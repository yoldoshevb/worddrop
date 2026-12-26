let D={}; function init(c){ g=c.getContext('2d'); A.use(g); } function plan(){ return {END:9,AU:[],FX:[],TL:[['x',0,9]]}; }
function F(tt){ t=2.24; g.setTransform(3,0,0,3,0,0); A.use(g); const v=1.62; dash('town','day',v*360,y=>{ at(48,y+24,()=>A.dog(0,.95,t,false,.95,{tongue:1})); at(168,y+28,()=>runner(.2,{mood:'push'}),0,1.12); },{y:.76,sx:.62}); flyer(402,207,.97); speed(v); }
