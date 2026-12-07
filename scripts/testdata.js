/* JS to generate generic test questions and multiple choices */
let questionlist=[]

for (i=0; i<= 19; i++){
questionlist.push("Question "+i+":what is the correct answer for "+i+"?:")
console.log(questionlist[i])
}
console.log(questionlist)


let answerlist=[]
let choicelist=[]

for (j=0;j<=19;j++){
	let choicelist=[]
	for (i=0; i<= 3; i++){
		choicelist.push("Answer"+(j)+(i))
		console.log(choicelist[i])
	}
	answerlist.push(choicelist)

}

console.log(answerlist)

console.log(choicelist)

console.log(questionlist)

/* JS to generate correct answers */
let correctAnswers=[]
for(i=0;i<=19;i++){
correctAnswers.push("Answer"+i+0)
}

/* This script generates this JSON for testing purposes.  */ 
/*
let questionlist=[0 "Question 0:what is the correct answer for 0?:"
, "Question 1:what is the correct answer for 1?:"
, "Question 2:what is the correct answer for 2?:"
, "Question 3:what is the correct answer for 3?:"
, "Question 4:what is the correct answer for 4?:"
, "Question 5:what is the correct answer for 5?:"
, "Question 6:what is the correct answer for 6?:"
, "Question 7:what is the correct answer for 7?:"
, "Question 8:what is the correct answer for 8?:"
, "Question 9:what is the correct answer for 9?:"
, "Question 10:what is the correct answer for 10?:"
, "Question 11:what is the correct answer for 11?:"
, "Question 12:what is the correct answer for 12?:"
, "Question 13:what is the correct answer for 13?:"
, "Question 14:what is the correct answer for 14?:"
, "Question 15:what is the correct answer for 15?:"
, "Question 16:what is the correct answer for 16?:"
, "Question 17:what is the correct answer for 17?:"
, "Question 18:what is the correct answer for 18?:"
, "Question 19:what is the correct answer for 19?:"]
*/
/* The order of each entry in the set of 4 is irrelevant. */
/*
let answerlist=[["Answer00", "Answer01", "Answer02", "Answer03"] 
, ["Answer13", "Answer12", "Answer11", "Answer10"] 
, ["Answer23", "Answer20", "Answer22", "Answer21"] 
, ["Answer33", "Answer30", "Answer31", "Answer32"] 
, ["Answer42", "Answer40", "Answer41", "Answer43"] 
, ["Answer51", "Answer52", "Answer53", "Answer50"] 
, ["Answer63", "Answer60", "Answer61", "Answer62"] 
, ["Answer73", "Answer71", "Answer72", "Answer70"] 
, ["Answer83", "Answer81", "Answer80", "Answer82"] 
, ["Answer92", "Answer93", "Answer90", "Answer91"] 
, ["Answer100", "Answer103", "Answer101", "Answer102"] 
, ["Answer113", "Answer111", "Answer110", "Answer112"] 
, ["Answer122", "Answer121", "Answer123", "Answer120"] 
, ["Answer130", "Answer133", "Answer131", "Answer132"] 
, ["Answer143", "Answer140", "Answer142", "Answer141"] 
, ["Answer150", "Answer152", "Answer153", "Answer151"] 
, ["Answer161", "Answer162", "Answer160", "Answer163"] 
, ["Answer170", "Answer171", "Answer172", "Answer173"] 
, ["Answer182", "Answer181", "Answer183", "Answer180"] 
, ["Answer193", "Answer192", "Answer190", "Answer191"]]
*/
/* The correct answers are correct regardless of order of choice arrays */
/*
let correctAnswers=["Answer00"
, "Answer10"
, "Answer20"
, "Answer30"
, "Answer40"
, "Answer50"
, "Answer60"
, "Answer70"
, "Answer80"
, "Answer90"
, "Answer100"
, "Answer110"
, "Answer120"
, "Answer130"
, "Answer140"
, "Answer150"
, "Answer160"
, "Answer170"
, "Answer180"
, "Answer190"]
*/