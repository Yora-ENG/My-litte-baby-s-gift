// EDIT THESE CHAPTERS: add your own messages and photo filenames.

const chapters = [
  {
    title: 'Happy birthday💗🎉🎂',
    letter: `To the most precious person on this planet..
In this whole world..
In this whole life💗💗 

In this beautiful day, there was born the most hermoso creature in this whole world..and today..
22th of December 2026..my little baby has grown one year older💗💗✨ 

May god bless your year and your whole life and fill it with happiness and success, inshallah Ameen 💗💗✨

It was the most lucky day of my life when I met you, and I'm willing to spend my whole life with you..I know words could never explain how much I love you..but you should know that there is no place in my heart left for anyone, cuz you already took it 💗 with every smile..every laugh..it gives me faith to continue in this life, it really makes my day brighter..being with you gives me power to continue day after another...

A real fact not just an opinion.. you're a handsome boy, intelligent, smart.. you're really so talented..and talking about your personality? It's the dream any girl could wish for..I know I might not be that perfect for you as you're that perfect for me..but I really hope you like this gift I've made specially for you my baby... you're the only one that deserves my efforts.. deserves my hard work.. deserves my whole time...

I'm sorry if I'm yapping so much in this letter😭💖 but as I told you no matter how much I type, it could never explain how much I really love you..I really appreciate every moment we spend together..and I'm really looking forward to continuing the rest of my life side by side next to you..

The love of my life💖 my daddy and my little baby🎀✨ mi amor..mi chiquito..mi vido💗💗 And I really want you to know that every single feeling I felt for you is so genuine..so real.`,
    photo: 'assets/memory1.png',
    caption: "Let's be silly together :3 ♡"
  },
  
{
    title: 'Our little memories... 💗',
    letter: `I still remember..our memories together even though we didn't have that much time together...
But really every single moment and every little detail with you makes my day and really makes me the happiest on earth..

And I remember..our arguments when in the end every thing become so emotional when our feelings are at its highest...and when you told me that you wanna be more than my boyfriend, that you wanna be my husband...that you wanna be mine forever..
Every time I read those things again I really can't help but blush and smile😭💖💖...from the depth of my heart it makes me so happy..🎀

I remember those times when you were being so affectionate 🥹..
Oh darling you really know how to make me melt for you~ 💗✨`,
    photo: 'assets/memory2.png',
    caption: 'our favorite Sticker of All the time'
},

{
    title: 'Make a wish! 🎂✨',
    letter: `I'm glad you reached here!!

And It's really my honor and my pleasure to be able to be a part of your birthday💖🎀 it was such an amazing day that brought you to our world🌍💗 

I'm so pleased to have the opportunity to say "Happy birthday day🎂🎈" to you my darling❤️ 

I wish that I could be with you at the moment you're celebrating but sadly the distance had to be born to separate us💗🎀 

I hope that I can be with you with that little gift I've made for you...
- I know this gift could never be as perfect as you deserve.. really apologizing :( 

- I love you so much my dear and I'll always love you foreverrrrrrr❤️ 

Now time to blow off the candle and make a wish🎂✨..!!!`,
    photo: 'assets/memory3.jpg',
    caption: 'Make a wish, My boy <3 🎂💗!'
}

];

const $=id=>document.getElementById(id), wait=ms=>new Promise(r=>setTimeout(r,ms));let page=0,busy=false,ready=false;
function render(){const c=chapters[page];$('chapter').textContent='✧ CHAPTER '+String(page+1).padStart(2,'0')+' ✧';$('title').textContent=c.title;$('letter').textContent=c.letter;$('photo').src=c.photo;$('caption').textContent=c.caption;$('count').textContent=`${page+1} / ${chapters.length}`;$('prev').disabled=page===0;$('next').disabled=page===chapters.length-1;}
// A flexible sheet made from hinged strips, with changing light and shadow.
async function flip(ms,back=false,onMiddle=null){
 const l=$('leaf'); l.className='flip'+(back?' back':''); l.replaceChildren();
 const count=24, width=l.getBoundingClientRect().width || l.offsetWidth;
 const strips=[]; let parent=l;
 for(let i=0;i<count;i++){
  const s=document.createElement('div'); s.className='curl-strip';
  s.style.width=(width/count+0.5)+'px';
  s.style[back?'right':'left']=i===0?'0px':(width/count)+'px';
  s.style.setProperty('--sheet-width',width+'px');
  s.style.setProperty('--offset',-(back?count-1-i:i)*width/count+'px');
  parent.append(s);parent=s;strips.push(s);
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced){if(onMiddle)onMiddle();l.className='';l.replaceChildren();return;}
 await new Promise(resolve=>{let start=null,changed=false;
 function frame(now){if(start===null)start=now;const t=Math.min(1,(now-start)/ms), ease=t*t*(3-2*t), sign=back?1:-1;
 const bend=Math.sin(Math.PI*t)*Math.PI*0.65;
 strips.forEach((s,i)=>{const angle=i===0?sign*(Math.PI*ease-bend/2):sign*bend/(count-1);s.style.transform=`rotateY(${angle}rad)`;s.style.setProperty('--shade',String(Math.max(0,Math.sin(Math.PI*t)*(.12+.24*i/count))));});
 if(t>=.5&&!changed){changed=true;if(onMiddle)onMiddle();}
 if(t<1)requestAnimationFrame(frame);else resolve();}requestAnimationFrame(frame);});
 l.className='';l.replaceChildren();
}
for(let i=0;i<65;i++){const s=document.createElement('span');s.className='particle';s.textContent=i%4?'·':'✦';s.style.cssText=`left:${i*37.71%100}%;top:${i*19.23%100}%;animation-delay:-${i*.17}s`; $('magic').append(s)}
for(let i=0;i<3;i++){const o=document.createElement('div');o.className='orbit';o.style.animationDelay=`-${i*3}s`;o.innerHTML='<svg class="butter" viewBox="0 0 48 42"><path d="M23 21L15 8 4 3 3 16 10 24 4 31 13 37 23 26 25 26 35 37 44 31 38 24 45 16 44 3 33 8 25 21Z" fill="#b78aff" stroke="#ffe9ae" stroke-width="2"/><path d="M24 15V31" stroke="#fff3cc" stroke-width="3"/></svg>'; $('magic').append(o)}
$('open').onclick=async()=>{if(busy)return;busy=true;$('open').hidden=true;$('hint').hidden=true;$('entrance').pause();$('flash').className='go';$('cover').className='zoom';$('magic').style.display='block';await wait(1250);$('cover').className='opening';$('spread').hidden=false;$('photo').style.visibility='hidden';await wait(850);for(const ms of [150,150,170,180,200,240,300,400,550,900])await flip(ms);render();$('photo').style.visibility='visible';$('nav').hidden=false;ready=true;busy=false;};
async function turn(n){if(!ready||busy||n<0||n>=chapters.length)return;busy=true;await flip(1100,n<page,()=>{page=n;render();});busy=false;}
$('prev').onclick=()=>turn(page-1);$('next').onclick=()=>turn(page+1);$('left').onclick=()=>turn(page-1);$('right').onclick=()=>turn(page+1);document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')turn(page+1);if(e.key==='ArrowLeft')turn(page-1)});
document.getElementById('left').onclick = null;