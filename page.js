const find = selector => document.querySelector(selector)
const menu = find('#menu')
menu.onclick = () => menu.ariaExpanded = String(menu.ariaExpanded !== 'true')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.ariaExpanded = 'false'
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.ariaExpanded === 'true') {
    menu.ariaExpanded = 'false'
    menu.focus()
  }
})
matchMedia('(max-width: 650px)').addEventListener('change', () => {
  menu.ariaExpanded = 'false'
})

const prints = document.querySelectorAll('#awards .print')
const photos = [
  {src: find('#photo').src, alt: find('#photo').alt, caption: find('#caption').textContent},
  {src: find('#behind').src, alt: 'Ayush sitting indoors in a white shirt', caption: 'Taking it easy'},
  {src: 'ayush.jpg', alt: 'Ayush wearing a suit and tie', caption: 'All dressed up'}
]
let current = 0
function flip(){
  current = (current+1)%photos.length
  const {src, alt, caption} = photos[current]
  Object.assign(find('#photo'), {src, alt})
  find('#behind').src = photos[(current+1)%photos.length].src
  find('#caption').textContent = caption
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    find('#album .print').animate([{transform:'translateX(-45px) rotate(-12deg)'},{}],{duration:330})
  }
}
find('#album').onclick = find('#flip').onclick = flip
for(const card of prints){
  card.onclick = () => {
    const photo = card.querySelector('img')
    find('#zoom img').src = photo.src
    find('#zoom img').alt = photo.alt
    find('#zoom a').href = photo.src
    find('#zoom').showModal()
  }
}
for(const dialog of document.querySelectorAll('dialog')){
  dialog.querySelector('.close').onclick = () => dialog.close()
}
const grain=document.createElement('canvas')
grain.width=grain.height=150
const paper=grain.getContext('2d')
for(let i=0;i<9000;i++){
  paper.fillStyle='rgba(60,43,24,'+Math.random()+')'
  paper.fillRect(Math.random()*150,Math.random()*150,1,1)
}
document.body.style.setProperty('--grain','url('+grain.toDataURL()+')')

const city=find('#city')
function skyline(){
  const width=city.clientWidth, height=city.clientHeight
  city.width=width*2
  city.height=height*2
  const ctx=city.getContext('2d')
  const scale=height/150
  ctx.scale(scale*2,scale*2)
  const w=width/scale
  ctx.strokeStyle='#283651'
  ctx.lineJoin='round'
  function shape(fill,...points){
    ctx.beginPath()
    for(const [x,y] of points) ctx.lineTo(x,y)
    if(fill){
      ctx.closePath()
      ctx.fillStyle=fill
      ctx.fill()
    }
    ctx.stroke()
  }
  function circle(x,y,r,color){
    ctx.beginPath()
    ctx.arc(x,y,r,0,Math.PI*2)
    ctx.fillStyle=color
    ctx.fill()
    ctx.stroke()
  }
  const colors=['#ffbd9e','#adceeb','#ffdf97','#b0dbc9','#d3c4ef']
  circle(w*.78,74,32,'#ffdc83')
  const planeX=w*.45
  ctx.save()
  ctx.translate(planeX,26)
  ctx.rotate(-.10)
  ctx.lineWidth=1.4
  shape('#a9cff2',[-9,-3],[6,-17],[12,-17],[6,-3])
  shape('#ff997b',[12,-2],[20,-12],[25,-12],[23,0])
  ctx.beginPath()
  ctx.moveTo(-26,1)
  ctx.quadraticCurveTo(-21,-5,-14,-5)
  ctx.lineTo(12,-4)
  ctx.lineTo(26,-1)
  ctx.quadraticCurveTo(20,5,5,5)
  ctx.lineTo(-17,5)
  ctx.quadraticCurveTo(-26,5,-26,1)
  ctx.fillStyle='#fffaf1'
  ctx.fill()
  ctx.stroke()
  shape('#285abc',[-23,0],[-18,-3],[-15,-3],[-16,0])
  ctx.fillStyle='#283651'
  for(let x=-11;x<=10;x+=5) ctx.fillRect(x,-2,2.2,2.5)
  shape('#a9cff2',[-9,3],[6,17],[12,17],[5,3])
  shape('#ff997b',[3,14],[10.5,14],[12,17],[6,17])
  ctx.restore()

  for(const [fraction,y] of [[.34,49],[.53,64],[.61,52]]){
    const x=w*fraction
    shape(null,[x-7,y-3],[x-2,y-2],[x,y+2],[x+3,y-2],[x+8,y-4])
  }
  for(let x=-3,i=0;x<w*.42;x+=16,i++){
    const y=50+Math.sin(i*21)*17+x/w*92
    shape(colors[i%5],[x,120],[x,y],[x+19,y-2],[x+19,120])
    for(let k=y+5;k<114;k+=7){
      for(let j=4;j<16;j+=5) shape(null,[x+j,k],[x+j,k+3])
    }
  }
  const tower=w*.16
  shape('#fff3d9',[tower-8,119],[tower,8],[tower+8,119])
  shape('#ffad94',[tower-10,43],[tower+10,43],[tower+6,50],[tower-6,50])
  shape(null,[tower-7,46],[tower+7,46])
  // Ahmedabad's riverfront, with the bridge in front of the old city.
  const bank = w * .56
  const span = w - bank
  const sandstone = '#f3b374'
  const cream = '#fff1ca'
  function block(x,y,width,height,fill){
    shape(fill,[x,y],[x+width,y],[x+width,y+height],[x,y+height])
  }
  const houses = Math.ceil(span / 22)
  const houseWidth = span / houses
  for(let i=0;i<houses;i++){
    const x=bank+i*houseWidth
    const roof=91-27*i/houses+8*Math.sin(i*2.4)
    block(x,roof,houseWidth,119-roof,colors[(i+2)%5])
    block(x-1,roof-2,houseWidth+2,3,cream)
    for(let y=roof+5;y<103;y+=10){
      for(const offset of [.25,.65]) block(x+offset*houseWidth,y,3,5,'#628393')
    }
  }
  // Carved sandstone gateway and three pointed arches.
  ctx.save()
  ctx.translate(bank+span*.73,108)
  const gateScale=Math.min(1.12,span/265)
  ctx.scale(gateScale,gateScale)
  block(-39,-55,78,55,sandstone)
  for(const x of [-24,0,24]){
    const peak=x===0 ? -46 : -39
    ctx.beginPath()
    ctx.moveTo(x-9,0)
    ctx.lineTo(x-9,-21)
    ctx.quadraticCurveTo(x-9,peak+7,x,peak)
    ctx.quadraticCurveTo(x+9,peak+7,x+9,-21)
    ctx.lineTo(x+9,0)
    ctx.fillStyle='#975446'
    ctx.fill()
    ctx.stroke()
    for(const side of [-1,1]) block(x+side*11-1,-49,2,49,cream)
  }
  block(-42,-58,84,5,cream)
  for(let x=-36;x<=36;x+=8) block(x-2,-64,4,6,sandstone)
  for(const x of [-36,36]){
    block(x-5,-70,10,12,sandstone)
    shape(cream,[x-8,-70],[x,-77],[x+8,-70])
    shape(null,[x,-77],[x,-82])
  }
  ctx.restore()
  for(let i=0;i<span/14;i++){
    const x=bank+8+i*14
    if(Math.abs(x-(bank+span*.73))<42*gateScale) continue
    circle(x,99+3*Math.sin(i),7+i%4,i%2?'#89bda0':'#b8d587')
  }
  block(bank,106,span,13,'#f1c49d')
  // White trusses and folded, kite-coloured roof panels.
  const bridgeStart=w*.545
  const bays=w<600 ? 3 : 5
  const bay=span*.56/bays
  const panels=['#fa886b','#ffc948','#71c6d0','#ee7991','#f7b249']
  for(let i=0;i<bays;i++){
    const x=bridgeStart+i*bay
    const peak=86-(i%2)*7
    block(x+bay*.44,110,bay*.12,10,cream)
    shape(panels[i],[x,98],[x+bay*.42,peak],[x+bay,98],[x+bay*.55,103])
    shape(null,[x+bay*.42,peak],[x+bay*.55,103])
    for(const [stroke,lineWidth] of [['#283651',3.5],['#fffdf1',1.8]]){
      ctx.strokeStyle=stroke
      ctx.lineWidth=lineWidth
      shape(null,[x,110],[x+bay*.42,peak],[x+bay,110])
    }
    ctx.strokeStyle='#283651'
    ctx.lineWidth=1
  }
  block(bridgeStart,109,bay*bays,4,cream)
  const kiteX=w*.895
  shape('#fb8069',[kiteX-9,21],[kiteX+4,14],[kiteX+10,26],[kiteX-3,33])
  shape(null,[kiteX+4,14],[kiteX-3,33],[kiteX-10,39],[kiteX-8,44],[kiteX-15,48])
  shape(null,[kiteX-9,21],[kiteX+10,26])
  shape('#9ad4eb',[-1,119],[w+1,119],[w+1,151],[-1,151])
  ctx.strokeStyle='#fff9e6'
  for(let i=0;i<w/8;i++){
    const x=i*8,y=124+Math.sin(i*43)*8+9
    shape(null,[x,y],[x+5+i%11,y])
  }
  ctx.strokeStyle='#283651'
  const boat=w*.51
  shape('#ffaf92',[boat-13,127],[boat+14,127],[boat+8,133],[boat-8,133])
  shape('#fffaf1',[boat,125],[boat,100],[boat-11,125])
  shape('#ffdc83',[boat+3,125],[boat+3,107],[boat+12,125])
}
skyline()
window.addEventListener('resize',skyline)
const nav = find('nav')
window.addEventListener('scroll',()=>nav.classList.toggle('compact',scrollY>30))
