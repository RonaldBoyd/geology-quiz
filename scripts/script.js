function shuffleStrings(strings) {
const shuffled = [...strings];

for (let i = shuffled.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
}
return shuffled;
}
// Credit due to the AI in my browser
//alist=["apple", "banana", "cherry","blueberry"]
//console.log(alist)
//const result = shuffleStrings(alist);
//console.log(result)

for(i=0;i<=19;i++){
answerlist[i]=shuffleStrings(answerlist[i])
}

function checkQues(x){
argx='ques'+x
argx+=": "+questionlist[x]
//alert(argx)
}
function checkResp(x,y){
//console.log(x,y)
//console.log(answerlist[x][y])
argz=x+" "+y+" "
argz+=answerlist[x][y]
//alert(argz)
}


for (x=0;x<=19;x++){
document.write('<div id=ques'+x+'><h2>'+questionlist[x]+'</h2>')

document.write('<ol>')
	for (y=0;y<=3;y++){
		ansStr="<li><input type='radio' id='ans"
		ansStr+=x+"' name='ans"+x+"' value="+answerlist[x][y]
		ansStr+=" onclick='checkResp("
		ansStr+=x
		ansStr+=','
		ansStr+=y
		ansStr+=")'>"
		ansStr+=answerlist[x][y]+"</li>"
		document.write(ansStr)
		}
document.write("</ol><button type='button' onclick='getSelectedValue("+x+")'>Verify</button></div>")
}

function getSelectedValue(x) {
const sname="ans"+x
const selectedAnswer = document.querySelector("input[name="+sname+"]:checked");
if (selectedAnswer) {

alert("Selected answer: " + selectedAnswer.value);
} else {

alert("No answer selected.");
}
resp=selectedAnswer
if(resp) {return resp} else {return "none"}
}

examAnswers=[]

function myFormData(){
for (i=0;i<=19;i++){
//console.log(i,questionlist[i])

examAnswers.push(getSelectedValue(i).value)
//resp=getSelectedValue(i).value
//console.log(i,resp)
}
if (examAnswers.length) { 
console.log(examAnswers)
scoreTest()
}
}

let grade=0
let wrong=0

function scoreTest(){
alert(examAnswers)
//alert(correctAnswers)
console.log(correctAnswers)
console.log(examAnswers)

for(i=0;i<=19;i++){
if(examAnswers[i]==correctAnswers[i]){
grade++
} else { 
wrong++ }
}
grade=Math.round((grade/20)*100)
alert(grade+'%')
alert(wrong+' incorrect')
//document.write(grade)
document.getElementById("grade").innerHTML = "Grade: "+String(grade)+"%";
document.getElementById("notice").innerHTML = "<button class='retry' onClick='window.location.reload();'>Refresh Browser to Retry.</button>";
}

