//set default and starting score to 501. Starting score of every game. 
let startingScore = 501;
let currentScore = 501;

//array to keep track of each entered score 
let scores = [];

//function to support check out combinations based on the current score. 
function suggestCheckout(score) {
  const checkouts = {
	//checkout suggestions every numbe below 170 has a suggested finish  
    170: "T20, T20, Bull",
    167: "T20, T19, Bull",
    164: "T20, T18, Bull",
    161: "T20, T17, Bull",
    160: "T20, T20, D20",
    158: "T20, T20, D19",
    157: "T20, T19, D20",
    156: "T20, T20, D18",
    155: "T20, T19, D19",
    154: "T20, T18, D20",
    153: "T20, T19, D18",
    152: "T20, T20, D16",
    151: "T20, T17, D20",
    150: "T20, T18, D18",
    149: "T20, T19, D16",
    148: "T20, T16, D20",
    147: "T20, T17, D18",
    146: "T20, T18, D16",
    145: "T20, T15, D20",
    144: "T20, T20, D12",
    143: "T20, T17, D16",
    142: "T20, T14, D20",
    141: "T20, T19, D12",
    140: "T20, T20, D10",
    139: "T19, T14, D20",
    138: "T20, T18, D12",
    137: "T20, T19, D10",
    136: "T20, T20, D8",
    135: "Bull, T15, D20",
    134: "T20, T14, D16",
    133: "T20, T19, D8",
    132: "Bull, Bull, D16",
    131: "T20, T13, D16",
    130: "T20, T20, D5",
    129: "T19, T16, D12",
    128: "T18, T14, D16",
    127: "T20, T17, D8",
    126: "T19, T19, D6",
    125: "25, T20, D20",
    124: "T20, T16, D8",
    123: "T19, T16, D9",
    122: "T18, T20, D4",
    121: "T20, T11, D14",
    120: "T20, 20, D20",
    119: "T19, 10, D16",
    118: "T20, 18, D20",
    117: "T20, 17, D20",
    116: "T20, 16, D20",
    115: "T20, 15, D20",
    114: "T20, 14, D20",
    113: "T20, 13, D20",
    112: "T20, 12, D20",
    111: "T20, 11, D20",
    110: "T20, 10, D20",
    109: "T20, 9, D20",
    108: "T20, 8, D20",
    107: "T19, 10, D20",
    106: "T20, 6, D20",
    105: "T20, 5, D20",
    104: "T18, 10, D20",
    103: "T17, 12, D20",
    102: "T20, 10, D16",
    101: "T17, 10, D20",
    100: "T20, D20",
    99: "T19, 10, D16",
    98: "T20, D19",
    97: "T19, D20",
    96: "T20, D18",
    95: "T19, D19",
    94: "T18, D20",
    93: "T19, D18",
    92: "T20, D16",
    91: "T17, D20",
    90: "T18, D18",
    89: "T19, D16",
    88: "T16, D20",
    87: "T17, D18",
    86: "T18, D16",
    85: "T15, D20",
    84: "T20, D12",
    83: "T17, D16",
    82: "Bull, D16",
    81: "T19, D12",
    80: "T20, D10",
    79: "T13, D20",
    78: "T18, D12",
    77: "T19, D10",
    76: "T20, D8",
    75: "T17, D12",
    74: "T14, D16",
    73: "T19, D8",
    72: "T16, D12",
    71: "T13, D16",
    70: "T18, D8",
    69: "T19, D6",
    68: "T20, D4",
    67: "T17, D8",
    66: "T10, D18",
    65: "T15, D10",
    64: "T16, D8",
    63: "T13, D12",
    62: "T10, D16",
    61: "T15, D8",
    60: "20, D20",
    59: "19, D20",
    58: "18, D20",
    57: "17, D20",
    56: "16, D20",
    55: "15, D20",
    54: "14, D20",
    53: "13, D20",
    52: "12, D20",
    51: "11, D20",
    50: "10, D20",
    49: "9, D20",
    48: "8, D20",
    47: "7, D20",
    46: "6, D20",
    45: "5, D20",
    44: "4, D20",
    43: "3, D20",
    42: "2, D20",
    41: "1, D20",
    40: "D20",
    38: "D19",
    36: "D18",
    34: "D17",
    32: "D16",
    30: "D15",
    28: "D14",
    26: "D13",
    24: "D12",
    22: "D11",
    20: "D10",
    18: "D9",
    16: "D8",
    14: "D7",
    12: "D6",
    10: "D5",
    8: "D4",
    6: "D3",
    4: "D2",
    2: "D1"
  };

	//if there is a checkout score will be returned if not no standard check out will be returned	
  return checkouts[score] || "No standard checkout";
}




//function to start or restart a new game 
function startGame() {
	//get the starting score from the input field and convert to a number. 
  startingScore = parseInt(document.getElementById("startingScore").value);

	// Validate the starting score: it must be a positive number
  if (isNaN(startingScore) || startingScore <= 0) {
    alert("Please enter a valid starting score.");
    return; //stop this function from running if input is unvalid 
  }
	
	//resets game state 
  currentScore = startingScore;	//set the current score to startingh score 
  scores = [];	//clear the score history array 
  
	//updates the display content on the webpage 
  document.getElementById("remaining").textContent = currentScore;	// Show remaining score
  document.getElementById("errorMsg").textContent = "";	// Clear any error messages
  document.getElementById("scoreInput").value = "";		// Clear input field
  document.getElementById("gameArea").style.display = "block";	// Show game area
}

//function to handle a submitted score 
function submitScore() {
  const scoreInput = document.getElementById("scoreInput");	//Get the input field element 
  const score = parseInt(scoreInput.value);	//convert input to a number 
  const errorMsg = document.getElementById("errorMsg");	//getting display element for error message. 



//validate input: must be a number between 0 and 180 
  if (isNaN(score) || score < 0 || score > 180) {
    errorMsg.textContent = "Enter a valid score (0 - 180)."; 
    return;	//stop the function if invalid score 
  }

//check if the entered score is greater then what is left 
  if (score > currentScore) {
    errorMsg.textContent = "Bust! Score exceeds remaining.";
    return;
  }

//subtract score from currtent total 
  currentScore -= score;
  
 //Add the valid score to the scores array to track history
  scores[scores.length] = score;

//update the reaming score ons screen 
  document.getElementById("remaining").textContent = currentScore;
  
// Suggest a checkout combination if one exists for the new score
  document.getElementById("checkout").textContent = suggestCheckout(currentScore);


 
 //clear errir message and input field 
  errorMsg.textContent = "";
  scoreInput.value = "";

//check if the score reaches exactly 0 if so game is over 
  if (currentScore === 0) {
    alert("🎯 Game Over! You've reached zero.");
    document.getElementById("gameArea").style.display = "none";
  }
}




//resets the game 
function resetGame() {
  document.getElementById("startingScore").value = "501";	//Reset starting score input
  document.getElementById("gameArea").style.display = "none"; // Hide game area until new game starts
}
