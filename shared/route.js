// All heights are top surfaces, positive y points down. Periods are in fixed ticks.
(function(g){
const route=[
  // centre, top, playable width, amplitude, period, initial phase
  [148,492,390], [538,444,208,48,216,0.6], [852,389,218],
  [1152,438,182,68,232,-1], [1446,364,192,71,208,0.4], [1740,339,226],
  [2040,406,166,73,196,-1.4], [2338,366,174,88,250,1.5],
  [2625,322,186,69,200,0], [2914,413,176], [3196,404,170,95,246,1.9],
  [3555,335,334]
].map(([x,y,w,a=0,period=1,phase=0],i)=>({i,x,y,w,a,period,phase}));
g.Chart={route, bells:[2,5,8], gate:3594, width:3710,
  top:(p,t)=>p.y+p.a*Math.sin(t*2*Math.PI/p.period+p.phase)};
})(globalThis);
