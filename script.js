function convertToRoman(num) {
  	const obj = {
      0:['M',1000], 
      1:['D', 500], 
      2:['C', 100], 
      3:['L', 50], 
      4:['X', 10], 
      5:['V', 5], 
      6:['I', 1]
    };

  //your code here

	let n=394;
let ones=["","I","II","III","IV","V","VI","VII","VIII","IX"];
let tens=["","X","XX","XXX","XL","L","LX","LXX","LXXX","XC"];
let hunds=["","C","CC","CCC","CD","D","DC","DCC","DCCC","CM"];
let thus=["","M","MM","MMM"];
let ans="";
let one="";
let ten="";
let hund="";
let thu="";
let count=1;
while(n>0){
    if(count==1){
        let temp=n%10;
        one+=ones[temp];
    }
    else if(count==2){
        let temp=n%10;
        ten+=tens[temp];
    }
    else if(count==3){
        let temp=n%10;
        hund+=hunds[temp];
    }
    else if(count==4){
        let temp=n%10;
        thu+=thus[temp];
    }
    else{
        continue;
    }
    n=Math.floor(n/10);
    count++;
}
ans+=thu;
ans+=hund;
ans+=ten;
ans+=one;
return ans;

}
// You can test your code by running the above function and printing it to console by pressing the run button at the top. To run it with input 36, uncomment the following line

console.log(convertToRoman(36));




// do not edit below this line
module.exports = convertToRoman
