const Noun = [
"Edward Chen",
"Emmanuel Domah",
"My cat",
"My dog",
"My dinosaur",
"My boss",
"The guy across the street",
"My friend from another country",
"The neighbors",
"My partner",
"My roomba"
];
const Verb = [
"ate my homework",
"broke my computer to smithereens",
"stole my eyes",
"deleted my files",
"burned my house down",
"broke my left leg",
"told my teacher that I did that",
"took my computer and wrote what you saw",
"challanged me to a game of chess (they bet 12 dollars)",
"gave me candy (I had to stop and eat it)"

];

function MakeExcuse(){
    const RandomNumN = Math.floor(Math.random() * Noun.length);
    const RandomNumV = Math.floor(Math.random() * Verb.length);
    document.getElementById("display").textContent = Noun[RandomNumN] +" "+ Verb[RandomNumV]; 

}
