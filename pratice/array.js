let fruit=['banana','oranges','pineapple']
//console.log(fruit[0])
fruit.push('mango')
fruit.unshift('apple')
// console.log(fruit);
fruit.pop('oranges');
fruit[2]='kiwi';

let colors=['green','yellow']
colors.splice(1,0,"pink","blue")

let arr=[14,12,4,54,6];
let a = arr.map(function(val){
  return val*val;
})

let b=arr.filter(function(val){
  if(val>10)
    return true;
})

let sum=arr.reduce(function(a,val)
 {
  return a+val;
 },0)

 let fin = arr.find(function(val){
  return val<20;
 })
