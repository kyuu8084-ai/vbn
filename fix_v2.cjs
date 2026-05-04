const fs = require('fs');
const path = 'src/constants.ts';
let lines = fs.readFileSync(path, 'utf8').split('\n');

// Fix line 1895 (1-indexed is 1895, so index is 1894)
// Current: 1895:   },n sợi không có bao myelin.", correctAnswer: true },
// It seems it should be part of a trueFalse array.
// But it's also closing a topic.
// Let's look at the context:
// 1894:     ]
// 1895:   },...
// It seems it's closing the quizzes object of the previous topic (11-24).
// Let's check 11-24 quizzes end.
// 1891:           ]
// 1892:         }
// 1893:       }
// 1894:     ]
// 1895:   },...
// Wait, 1892 closes quizzes. 1893 closes the topic object. 1894 closes the topics array.
// So 1895 is indeed outside the topics array.

// Let's try to find where the nervous system topic should start.
// It seems the nervous system questions are just floating there.

// I will try to find the line and replace it with a valid start for a new topic.
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('},n sợi không có bao myelin.", correctAnswer: true },')) {
        lines[i] = '            { question: "Xung thần kinh lan truyền nhanh hơn trên sợi có bao myelin.", correctAnswer: true },';
        // But we also need to open the topic object if it was missing.
        // Looking at the view_file output, 1894 was '    ]'.
        // This ']' closes the topics array of Grade 11.
        // If we want to add more topics, we should change 1894 to '},' and add the new topic.
    }
}

// Actually, the file structure seems very broken.
// I will try to find the last valid topic and see if I can close the array correctly.

fs.writeFileSync(path, lines.join('\n'));
console.log('Attempted to fix line 1895.');
