let score=0,streak=0,bestStreak=0,timeLeft=60,current=null,playing=false,iv=null,correct=0,total=0;
const $=id=>document.getElementById(id);
function level(){return 1+Math.floor(correct/5);}
function rand(max){return 2+Math.floor(Math.random()*max);}
function makeQuestion(){let op=$('op').value;if(op==='mix')op=['+','-','x','/'][Math.floor(Math.random()*4)];const L=level();let a,b,ans;
 if(op==='+'){a=rand(20*L);b=rand(20*L);ans=a+b;}
 else if(op==='-'){a=rand(25*L);b=rand(a-1);ans=a-b;}
 else if(op==='x'){a=rand(6+3*L);b=rand(9);ans=a*b;}
 else{b=rand(9);ans=rand(6+3*L);a=b*ans;}
 current={a:a,b:b,op:op,ans:ans};$('question').textContent=a+' '+op+' '+b+' = ?';$('answer').value='';$('answer').focus();}
function update(){$('score').textContent=score;$('streak').textContent=streak;$('timer').textContent=timeLeft;$('level').textContent=level();}
function start(){score=0;streak=0;bestStreak=0;correct=0;total=0;timeLeft=60;playing=true;clearInterval(iv);update();makeQuestion();$('feedback').textContent='Go! Correct answers earn 10 + streak bonus.';
 iv=setInterval(()=>{timeLeft--;update();if(timeLeft<=0)finish();},1000);}
function finish(){playing=false;clearInterval(iv);const best=+(localStorage.getItem('era-math-best')||0);if(score>best)localStorage.setItem('era-math-best',score);
 $('question').textContent='Time up!';$('feedback').textContent='Score '+score+' · '+correct+'/'+total+' correct · best streak '+bestStreak;
 $('bestLine').textContent='Best score: '+Math.max(best,score)+'. Press Start to play again.';update();}
function check(){if(!playing||!current){$('feedback').textContent='Press Start first.';return;}const v=parseFloat($('answer').value);if(!Number.isFinite(v))return;total++;
 if(v===current.ans){correct++;streak++;bestStreak=Math.max(bestStreak,streak);const pts=10+Math.min(streak,10);score+=pts;$('feedback').textContent='✓ Correct! +'+pts+' points';}
 else{streak=0;$('feedback').textContent='✕ Not quite — '+current.a+' '+current.op+' '+current.b+' = '+current.ans;}
 update();makeQuestion();}
$('startBtn').onclick=start;$('checkBtn').onclick=check;
$('answer').addEventListener('keydown',e=>{if(e.key==='Enter')check();});
$('bestLine').textContent='Best score: '+(localStorage.getItem('era-math-best')||0);
update();
