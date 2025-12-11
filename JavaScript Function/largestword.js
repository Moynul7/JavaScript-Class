// Largest word find

function findLargestWord(sentence) {
    let words = sentence.split(' ');
    
    let largest = '';
    for(const word of words){
        if(word.length > largest.length){
            largest = word;
        }
    }
    return largest;
}

const sentence = 'I am learning programing to bacome a programmer';
const result = findLargestWord(sentence);
console.log(result);


//Smallest word find;

function smallestWordFind(sentence2) {
    let words = sentence2.split(' ');
    let smallest = words[0];
    for(const word of words){
        if(word.length < smallest.length){
            smallest = word;
        }
    }
    console.log(smallest);
}

const sentence2 = 'Im learning programing to bacome a programmer';
smallestWordFind(sentence2)


const randomNumber = Math.round(Math.random() * (20 - 10) + 10);
console.log(randomNumber);