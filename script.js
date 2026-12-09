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
const So = [
    "so I couldn't come to work",
    "so I just could not make it in today",
    "so if I tried to come in, I would be late",
    "so looking at my options, I just couldn't come today",
    "so when this happened, I just could not do anything"
]
const Plause = [
    "Straight up tomfoolery",
    "Ridiculous, but no crazy",
    "Betwixed",
    "Plausable but perculiar",
    "Clearly Plausble"
]
const Level = document.getElementById("Level");
Level.addEventListener("input", function(){
    const Pid = Plause[Level.value];
    document.getElementById("Plause").textContent = Pid;
});

function MakeExcuse(){
    const RandomNumN = Math.floor(Math.random() * Noun.length);
    const RandomNumV = Math.floor(Math.random() * Verb.length);
    const RandomNumS = Math.floor(Math.random() * So.length);
    document.getElementById("display").textContent = Noun[RandomNumN] +" "+ Verb[RandomNumV] + ", " + So[RandomNumS]; 

}
