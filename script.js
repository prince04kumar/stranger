const entry=document.getElementById("entry")
const main=document.getElementById("main")
const enter=document.getElementById("enter")
const will=document.getElementById("will")
const sound=document.getElementById("gateSound")
const vid1=document.getElementById("vid1")

const GITHUB_USERNAME='prince04kumar'

let targetX=innerWidth/2
let targetY=innerHeight/2
let currentX=targetX
let currentY=targetY
const radius=180
const ease=0.12

// Fetch GitHub data
async function fetchGitHubData(){
    try{
        const userRes=await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
        const user=await userRes.json()
        
        const reposRes=await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`)
        const repos=await reposRes.json()
        
        // Update name
        document.querySelector('.hero-text h1').textContent=user.name||GITHUB_USERNAME
        
        // Update GitHub link
        document.getElementById('githubLink').href=user.html_url
        
        // Extract skills from repos
        const languages=new Set()
        repos.forEach(repo=>{
            if(repo.language)languages.add(repo.language)
        })
        
        // Update skills section
        const skillsContainer=document.getElementById('skillsContainer')
        if(languages.size>0){
            skillsContainer.innerHTML=''
            Array.from(languages).slice(0,12).forEach(lang=>{
                const card=document.createElement('div')
                card.className='card'
                card.textContent=lang
                skillsContainer.appendChild(card)
            })
        }
        
        // Add top repos to projects section
        const projectsSection=document.getElementById('projects')
        const topRepos=repos.filter(r=>!r.fork).slice(0,6)
        
        if(topRepos.length>0){
            const repoCards=document.createElement('div')
            repoCards.className='cards'
            repoCards.style.marginTop='40px'
            
            topRepos.forEach(repo=>{
                const card=document.createElement('div')
                card.className='card project-card'
                card.innerHTML=`<h3>${repo.name}</h3><p>${repo.description||'No description'}</p>`
                card.style.cursor='pointer'
                card.onclick=()=>window.open(repo.html_url,'_blank')
                repoCards.appendChild(card)
            })
            
            projectsSection.querySelector('p').after(repoCards)
        }
    }catch(err){
        console.error('Error fetching GitHub data:',err)
    }
}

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
                }else{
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
        fetchGitHubData()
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
