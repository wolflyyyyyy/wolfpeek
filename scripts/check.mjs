import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch(process.env.CHROME_CHANNEL ? {channel:process.env.CHROME_CHANNEL} : {})
const url = new URL('../assets/interactive.html',import.meta.url).href
try {
 for(const width of [720,390,320]){
  const mobile=width<600
  const p=await browser.newPage({viewport:{width,height:600},hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference',offline:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(8500)
  await p.goto(url)
  const status=()=>p.locator('#status').textContent()
  const checked=()=>p.locator('input:checked').count()
  const step=()=>p.locator('input[type=text]').first()
  const press=sel=>mobile?p.tap(sel):p.click(sel)
  if(!mobile){
   await p.hover('#stage')
   await p.waitForSelector('.choices [aria-pressed=true]')
   assert.ok(await p.isVisible('.cursor'))
   await press('#play')
   assert.ok(await p.isHidden('.cursor'))
   assert.equal(await status(),'已暂停')
   await p.waitForTimeout(1550)
   assert.ok(await p.isVisible('textarea'))
   await press('#play')
   await p.waitForSelector('input:checked')
   await p.waitForFunction(()=>document.querySelector('#status').textContent==='演示结束')
   assert.equal(await checked(),1)
   await press('.edit')
  }else{
   assert.equal(await status(),'可直接试用')
   await press('textarea')
  }
  await p.fill('textarea','换成周末拍短片')
  await press('.choices button:nth-child(2)')
  await press('.primary')
  assert.equal(await step().inputValue(),'写一句开场白')
  await step().fill('保留我自己的开头')
  await press('input[type=checkbox]')
  await press('#play')
  await p.waitForSelector('.choices [aria-pressed=true]')
  await press('#back')
  assert.equal(await step().inputValue(),'保留我自己的开头')
  assert.equal(await checked(),1)
  await p.reload()
  await p.keyboard.press('Tab')
  assert.equal(await status(),'试用中')
  assert.ok(await p.isHidden('.cursor'))
  await p.waitForTimeout(1550)
  assert.equal(await p.locator('.choices [aria-pressed=true]').count(),0)
  await p.fill('textarea','  ')
  await press('.choices button:last-child')
  assert.ok(await p.isDisabled('.primary'))
  await p.fill('textarea','学摄影')
  await press('.primary')
  assert.equal(await step().inputValue(),'找一个入门示范')
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && document.querySelector('.paper').scrollHeight<=document.querySelector('.paper').clientHeight))
  assert.deepEqual(errors,[])
  console.log('OK',width)
  await p.close()
 }
}finally{await browser.close()}
