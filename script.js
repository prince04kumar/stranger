const entry=document.getElementById("entry")
const main=document.getElementById("main")
const enter=document.getElementById("enter")
const will=document.getElementById("will")
const sound=document.getElementById("gateSound")
const vid1=document.getElementById("vid1")

let targetX=innerWidth/2
let targetY=innerHeight/2
let currentX=targetX
let currentY=targetY
const radius=180
const ease=0.12

// Video control for slow motion and reverse
if(vid1){
    vid1.playbackRate=0.5
    let forward=true
    let reverseInterval=null
    
    vid1.addEventListener('timeupdate',()=>{
        if(forward && vid1.currentTime>=vid1.duration-0.1){
            forward=false
            vid1.pause()
            reverseInterval=setInterval(()=>{
                if(vid1.currentTime<=0.1){
                    clearInterval(reverseInterval)
                    forward=true
                    vid1.playbackRate=0.5
                    vid1.play()
                }else   {
                    vid1.currentTime-=0.033
                }
            },33)
        }
    })
}

enter.onclick=()=>{
    sound.play()
    entry.classList.add("open")
    setTimeout(()=>{
        entry.style.display="none"
        main.style.display="block"
        document.body.style.overflow="auto"
        animate()
    },2600)
}

window.addEventListener("mousemove",e=>{
    targetX=e.clientX
    targetY=e.clientY
})

window.addEventListener("touchmove",e=>{
    const t=e.touches[0]
    targetX=t.clientX
    targetY=t.clientY
})

function animate(){
    currentX+=(targetX-currentX)*ease
    currentY+=(targetY-currentY)*ease
will.style.maskImage=`radial-gradient(circle ${radius}px at ${currentX}px ${currentY}px, transparent 20%, black 100%)`
will.style.webkitMaskImage=`radial-gradient(circle ${radius}px at ${currentX}px ${currentY}px, transparent 30%, black 100%)`

    requestAnimationFrame(animate)
}

function go(id){
    document.getElementById(id).scrollIntoView({behavior:"smooth"})
}
