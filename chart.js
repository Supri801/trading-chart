// const canvas = document.getElementById("chartCanvas")
// const ctx = canvas.getContext("2d")

// canvas.width = canvas.offsetWidth
// canvas.height = canvas.offsetHeight

// let timeframe = 1000
// let tickSpeed = 120

// let candleWidth = 8
// let gap = 4

// const charts = {

// chart1m:{
// timeframe:60000,
// candles:[],
// currentCandle:null,
// price:100,
// candleStartTime:0
// },

// chart5m:{
// timeframe:300000,
// candles:[],
// currentCandle:null,
// price:100,
// candleStartTime:0
// }

// }

// let activeChart = charts.chart1m

// let mouseX = 0
// let mouseY = 0

// let zoom = 1
// let offset = 0

// function createHistory(chart){

// for(let i=0;i<60;i++){

// let open = chart.price
// let close = open + (Math.random()*4 - 2)
// let high = Math.max(open,close) + Math.random()*2
// let low = Math.min(open,close) - Math.random()*2
// let volume = Math.random()*100

// chart.price = close

// chart.candles.push({
// open,high,low,close,volume,
// time:Date.now() - (60-i)*chart.timeframe
// })

// }

// }

// createHistory(charts.chart1m)
// createHistory(charts.chart5m)
// createHistory()
// function newCandle(chart){

// chart.currentCandle = {
// open:chart.price,
// high:chart.price,
// low:chart.price,
// close:chart.price,
// volume:0,
// time:Date.now()
// }

// chart.candleStartTime = Date.now()

// }
// newCandle(charts.chart1m)
// newCandle(charts.chart5m)

// function marketTick(chart){

// if(!chart.currentCandle) return

// let move = (Math.random()-0.5)*0.4

// chart.price += move

// chart.currentCandle.close = chart.price

// if(chart.price > chart.currentCandle.high) chart.currentCandle.high = chart.price
// if(chart.price < chart.currentCandle.low) chart.currentCandle.low = chart.price

// chart.currentCandle.volume += Math.random()*3

// if(Date.now() - chart.candleStartTime >= chart.timeframe){

// chart.candles.push(chart.currentCandle)

// if(chart.candles.length>200){
// chart.candles.shift()
// }

// newCandle(chart)

// }

// }

// setInterval(()=>{

// marketTick(charts.chart1m)
// marketTick(charts.chart5m)

// },tickSpeed)
// newCandle()

// setInterval(marketTick,tickSpeed)

// canvas.addEventListener("mousemove",e=>{

// let rect = canvas.getBoundingClientRect()

// mouseX = e.clientX - rect.left
// mouseY = e.clientY - rect.top

// })

// function draw(){

// ctx.clearRect(0,0,canvas.width,canvas.height)

// let chartHeight = canvas.height - 100

// let all = [...activeChart.candles]

// if(activeChart.currentCandle)
// all.push(activeChart.currentCandle)

// if(all.length === 0) return

// let max = Math.max(...all.map(c=>c.high))
// let min = Math.min(...all.map(c=>c.low))

// let scale = chartHeight / (max-min)

// all.forEach((c,i)=>{

// let x = i*(candleWidth+gap)*zoom + 60 - offset

// let openY = chartHeight - (c.open-min)*scale
// let closeY = chartHeight - (c.close-min)*scale
// let highY = chartHeight - (c.high-min)*scale
// let lowY = chartHeight - (c.low-min)*scale

// let center = x + candleWidth/2

// ctx.strokeStyle = "white"

// ctx.beginPath()
// ctx.moveTo(center,highY)
// ctx.lineTo(center,lowY)
// ctx.stroke()

// ctx.fillStyle = c.close>c.open ? "#22c55e" : "#ef4444"

// ctx.fillRect(
// x,
// Math.min(openY,closeY),
// candleWidth,
// Math.abs(openY-closeY)
// )

// })

// ctx.fillStyle="#aaa"
// ctx.font="11px Arial"

// for(let i=0;i<10;i++){

// let p = min + (max-min)/10 * i
// let y = chartHeight - (p-min)*scale

// ctx.fillText(p.toFixed(2),canvas.width-60,y)

// }

// let timeBarY = canvas.height - 40

// ctx.fillStyle = "#111"
// ctx.fillRect(0,timeBarY,canvas.width,40)

// ctx.strokeStyle = "#333"
// ctx.beginPath()
// ctx.moveTo(0,timeBarY)
// ctx.lineTo(canvas.width,timeBarY)
// ctx.stroke()

// ctx.fillStyle = "#ccc"
// ctx.font = "11px Arial"

// all.forEach((c,i)=>{

// if(i % 8 === 0){

// let x = i*(candleWidth+gap)*zoom + 60 - offset

// if(x > 0 && x < canvas.width){

// let date = new Date(c.time)

// let h = date.getHours().toString().padStart(2,"0")
// let m = date.getMinutes().toString().padStart(2,"0")
// let s = date.getSeconds().toString().padStart(2,"0")

// let label = h + ":" + m + ":" + s

// ctx.fillText(label,x,timeBarY+20)

// }

// }

// })

// ctx.strokeStyle="#475569"

// ctx.beginPath()
// ctx.moveTo(mouseX,0)
// ctx.lineTo(mouseX,canvas.height)
// ctx.stroke()

// ctx.beginPath()
// ctx.moveTo(0,mouseY)
// ctx.lineTo(canvas.width,mouseY)
// ctx.stroke()

// let index = Math.floor((mouseX + offset - 60)/(candleWidth+gap)/zoom)

// let c = all[index]

// if(c){

// document.getElementById("ohlc").innerHTML =
// "O:"+c.open.toFixed(2)+
// " H:"+c.high.toFixed(2)+
// " L:"+c.low.toFixed(2)+
// " C:"+c.close.toFixed(2)

// }

// requestAnimationFrame(draw)

// }

// draw()

// canvas.addEventListener("wheel",e=>{

// if(e.deltaY<0) zoom*=1.1
// else zoom*=0.9

// })

// let dragging=false

// canvas.addEventListener("mousedown",()=>dragging=true)

// canvas.addEventListener("mouseup",()=>dragging=false)

// canvas.addEventListener("mousemove",e=>{

// if(dragging){
// offset += e.movementX
// }

// })

// document.getElementById("tf1m").onclick = ()=>{

// activeChart = charts.chart1m

// }

// document.getElementById("tf5m").onclick = ()=>{

// activeChart = charts.chart5m

// }


const canvas = document.getElementById("chartCanvas")
const ctx = canvas.getContext("2d")

canvas.width = canvas.offsetWidth
canvas.height = canvas.offsetHeight

let tickSpeed = 120

let candleWidth = 8
let gap = 4

/* ---------------- CHART STATES ---------------- */

const charts = {

chart1m:{
timeframe:60000,
candles:[],
currentCandle:null,
price:100,
candleStartTime:0
},

chart5m:{
timeframe:300000,
candles:[],
currentCandle:null,
price:100,
candleStartTime:0
}

}

let activeChart = charts.chart1m

console.log("Charts initialized:", charts)

/* ---------------- MOUSE ---------------- */

let mouseX = 0
let mouseY = 0

let zoom = 1
let offset = 0

/* ---------------- HISTORY ---------------- */
createHistory(charts.chart1m)
createHistory(charts.chart5m)

function createHistory(chart){

console.log("Creating history for timeframe:", chart.timeframe)

for(let i=0;i<60;i++){

let open = chart.price
let close = open + (Math.random()*4 - 2)
let high = Math.max(open,close) + Math.random()*2
let low = Math.min(open,close) - Math.random()*2
let volume = Math.random()*100

chart.price = close

chart.candles.push({
open,high,low,close,volume,
time:Date.now() - (60-i)*chart.timeframe
})

}

console.log("History created:", chart.candles.length)

}

/* create history for both charts */



/* ---------------- NEW CANDLE ---------------- */

newCandle(charts.chart1m)
newCandle(charts.chart5m)

function newCandle(chart){


// newCandle(charts.chart1m)
// newCandle(charts.chart5m)

// function createHistory(chart){

console.log("New candle started:", chart.timeframe)
chart.currentCandle = {
open:chart.price,
high:chart.price,
low:chart.price,
close:chart.price,
volume:0,
time:Date.now()
}

chart.candleStartTime = Date.now()

}


/* ---------------- MARKET ENGINE ---------------- */
setInterval(()=>{

marketTick(charts.chart1m)
marketTick(charts.chart5m)

},tickSpeed)

function marketTick(chart){

if(!chart.currentCandle) return

let move = (Math.random()-0.5)*0.4

chart.price += move

chart.currentCandle.close = chart.price

if(chart.price > chart.currentCandle.high) chart.currentCandle.high = chart.price
if(chart.price < chart.currentCandle.low) chart.currentCandle.low = chart.price

chart.currentCandle.volume += Math.random()*3

console.log("Tick | TF:",chart.timeframe," Price:",chart.price.toFixed(2))

if(Date.now() - chart.candleStartTime >= chart.timeframe){

console.log("Candle closed:", chart.currentCandle)

chart.candles.push(chart.currentCandle)

if(chart.candles.length>200){
chart.candles.shift()
}

newCandle(chart)

}

}

/* run both chart engines */

setInterval(()=>{

marketTick(charts.chart1m)
marketTick(charts.chart5m)

},tickSpeed)

/* ---------------- MOUSE EVENTS ---------------- */

canvas.addEventListener("mousemove",e=>{

let rect = canvas.getBoundingClientRect()

mouseX = e.clientX - rect.left
mouseY = e.clientY - rect.top

})

/* ---------------- DRAW ENGINE ---------------- */

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height)

let chartHeight = canvas.height - 100

let all = [...activeChart.candles]

if(activeChart.currentCandle)
all.push(activeChart.currentCandle)

if(all.length === 0){
requestAnimationFrame(draw)
return
}
let max = Math.max(...all.map(c=>c.high))
let min = Math.min(...all.map(c=>c.low))

let scale = chartHeight / (max-min || 1) 

/* draw candles */

all.forEach((c,i)=>{

let x = i*(candleWidth+gap)*zoom + 60 - offset

let openY = chartHeight - (c.open-min)*scale
let closeY = chartHeight - (c.close-min)*scale
let highY = chartHeight - (c.high-min)*scale
let lowY = chartHeight - (c.low-min)*scale

let center = x + candleWidth/2

ctx.strokeStyle = "white"

ctx.beginPath()
ctx.moveTo(center,highY)
ctx.lineTo(center,lowY)
ctx.stroke()

ctx.fillStyle = c.close>c.open ? "#22c55e" : "#ef4444"

ctx.fillRect(
x,
Math.min(openY,closeY),
candleWidth,
Math.abs(openY-closeY)
)

})

/* price scale */

ctx.fillStyle="#aaa"
ctx.font="11px Arial"

for(let i=0;i<10;i++){

let p = min + (max-min)/10 * i
let y = chartHeight - (p-min)*scale

ctx.fillText(p.toFixed(2),canvas.width-60,y)

}

/* time scale */

let timeBarY = canvas.height - 40

ctx.fillStyle = "#111"
ctx.fillRect(0,timeBarY,canvas.width,40)

ctx.strokeStyle = "#333"
ctx.beginPath()
ctx.moveTo(0,timeBarY)
ctx.lineTo(canvas.width,timeBarY)
ctx.stroke()

ctx.fillStyle = "#ccc"
ctx.font = "11px Arial"

all.forEach((c,i)=>{

if(i % 8 === 0){

let x = i*(candleWidth+gap)*zoom + 60 - offset

if(x > 0 && x < canvas.width){

let date = new Date(c.time)

let h = date.getHours().toString().padStart(2,"0")
let m = date.getMinutes().toString().padStart(2,"0")
let s = date.getSeconds().toString().padStart(2,"0")

let label = h + ":" + m + ":" + s

ctx.fillText(label,x,timeBarY+20)

}

}

})

/* crosshair */

ctx.strokeStyle="#475569"

ctx.beginPath()
ctx.moveTo(mouseX,0)
ctx.lineTo(mouseX,canvas.height)
ctx.stroke()

ctx.beginPath()
ctx.moveTo(0,mouseY)
ctx.lineTo(canvas.width,mouseY)
ctx.stroke()

/* OHLC */

let index = Math.floor((mouseX + offset - 60)/(candleWidth+gap)/zoom)

let c = all[index]

if(c){

document.getElementById("ohlc").innerHTML =
"O:"+c.open.toFixed(2)+
" H:"+c.high.toFixed(2)+
" L:"+c.low.toFixed(2)+
" C:"+c.close.toFixed(2)

}

requestAnimationFrame(draw)

}

draw()

/* ---------------- ZOOM ---------------- */

canvas.addEventListener("wheel",e=>{

if(e.deltaY<0) zoom*=1.1
else zoom*=0.9

console.log("Zoom:",zoom)

})

/* ---------------- DRAG ---------------- */

let dragging=false

canvas.addEventListener("mousedown",()=>dragging=true)
canvas.addEventListener("mouseup",()=>dragging=false)

canvas.addEventListener("mousemove",e=>{

if(dragging){
offset += e.movementX
console.log("Offset:",offset)
}

})

/* ---------------- TIMEFRAME SWITCH ---------------- */

document.getElementById("tf1m").onclick = ()=>{

console.log("Switching to 1M chart")

activeChart = charts.chart1m

}

document.getElementById("tf5m").onclick = ()=>{

console.log("Switching to 5M chart")

activeChart = charts.chart5m

}