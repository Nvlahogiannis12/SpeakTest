function readDexEntry() {
  const entry = [
"Very Productive Meeting",
"Anything to add",
"Yes Yes I agree",
"Let's circle back on that",
"Very Productive Meeting",
"Anything to add",
"Yes Yes I agree",
"Let's circle back on that",
"Very Productive Meeting",
"Anything to add",
"Yes Yes I agree",
"Let's circle back on that",
"Very Productive Meeting",
"Anything to add",
"Yes Yes I agree",
"Let's circle back on that",
"Very Productive Meeting",
"Anything to add",
"Yes Yes I agree",
"Let's circle back on that",
"Very Productive Meeting",
"Anything to add",
"Yes Yes I agree",
"Let's circle back on that",
"Very Productive Meeting",
"Anything to add",
"Yes Yes I agree"
  ];

  const pokedexDiv = document.getElementById("pokedex");
  pokedexDiv.innerHTML = "";

  const voices = speechSynthesis.getVoices();

  // Pick a more masculine or neutral voice
  const dexVoice = voices.find(v =>
    v.name.toLowerCase().includes("david") || 
    v.name.toLowerCase().includes("male") ||
    v.name.toLowerCase().includes("alex")
  ) || voices[0];

  entry.forEach((line, index) => {
    // Animate text in Pokédex style
    setTimeout(() => {
      pokedexDiv.innerHTML = line;
      
      const utter = new SpeechSynthesisUtterance(line);
      utter.voice = dexVoice;
      // utter.pitch = 0.585;
      utter.pitch = 4;
      utter.rate = 2;  
      utter.volume = 1;

      speechSynthesis.speak(utter);
    }, index * 1000); // pause ~87s between lines for robotic effect
  });
}