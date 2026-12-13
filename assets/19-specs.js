window.DL_SPECS = {
    'a1-be': {
        family: 'be',
        subjects: [['I', 'am', 'sg'], ['She', 'is', 'sg'], ['He', 'is', 'sg'], ['It', 'is', 'sg'],
                   ['They', 'are', 'pl'], ['We', 'are', 'pl'], ['My parents', 'are', 'pl'], ['You', 'are', 'both']],
        complements: [['a teacher', 'sg', 'easy'], ['ready now', 'both', 'easy'], ['at home', 'both', 'easy'],
                      ['from Egypt', 'both', 'medium'], ['very tired', 'both', 'medium'], ['in the office', 'both', 'medium'],
                      ['a doctor', 'sg', 'easy'], ['students', 'pl', 'medium'], ['my best friend', 'sg', 'hard'],
                      ['at work', 'both', 'easy'], ['a good idea', 'sg', 'hard'], ['late again', 'both', 'hard']]
    },

    'a1-pronouns': {
        family: 'slot',
        options: ['my', 'your', 'his', 'her', 'our', 'their'],
        frames: [
            { t: '{owner} is here. This is ______ bag.', slot: 'owner', level: 'easy' },
            { t: '{owner2} is a friend of mine. I know ______ well.', slot: 'owner2', level: 'hard', options: ['me', 'him', 'her', 'us', 'them'] },
            { t: '{owner3} is new here. This is ______ desk.', slot: 'owner3', level: 'medium' },
            { t: '{owner4} sent the file. Have you read ______ email?', slot: 'owner4', level: 'hard' },
            { t: '{owner5} called. I will call ______ back.', slot: 'owner5', level: 'medium', options: ['him', 'her', 'them', 'me', 'us'] },
            { t: '{owner6} sent this. Please reply to ______ today.', slot: 'owner6', level: 'hard', options: ['him', 'her', 'them', 'me', 'us'] }
        ],
        slots: {
            owner: [['Ahmed', 'his'], ['Mona', 'her'], ['My parents', 'their'], ['I', 'my'], ['We', 'our'], ['You', 'your'],
                    ['The teacher', 'his'], ['My sister', 'her'], ['The boys', 'their'], ['My father', 'his'],
                    ['Hana', 'her'], ['The children', 'their']],
            owner2: [['Ahmed', 'him'], ['Mona', 'her'], ['My parents', 'them'], ['We', 'us'], ['The students', 'them'],
                     ['My brother', 'him'], ['Hana', 'her'], ['The neighbours', 'them']],
            owner3: [['Karim', 'his'], ['Sara', 'her'], ['The new interns', 'their'], ['I', 'my'], ['You', 'your']],
            owner4: [['Karim', 'his'], ['Sara', 'her'], ['The managers', 'their'], ['We', 'our'], ['The client', 'his']],
            owner5: [['Ahmed', 'him'], ['Mona', 'her'], ['My parents', 'them'], ['The client', 'him'], ['The staff', 'them'], ['Hana', 'her']],
            owner6: [['Ahmed', 'him'], ['Mona', 'her'], ['My parents', 'them'], ['The client', 'him'], ['The interns', 'them']]
        }
    },

    'a1-articles': {
        family: 'slot',
        options: ['a', 'an', 'the'],
        frames: [
            { t: 'I have ______ {n}.', slot: 'n', level: 'easy' },
            { t: 'She is ______ {j}.', slot: 'j', level: 'medium' },
            { t: 'We need ______ {pl}.', slot: 'pl', level: 'hard', options: ['a', 'an', 'the'] },
            { t: 'He is reading ______ {r}.', slot: 'r', level: 'medium' }
        ],
        slots: {
            n: [['orange', 'an'], ['book', 'a'], ['apple', 'an'], ['car', 'a'], ['umbrella', 'an'],
                ['hour', 'an'], ['university', 'a'], ['egg', 'an'], ['pen', 'a'], ['idea', 'an'],
                ['honest answer', 'an'], ['European city', 'a'], ['island', 'an'], ['desk', 'a'],
                ['old photo', 'an'], ['new laptop', 'a'], ['ice cream', 'an'], ['ticket', 'a']],
            j: [['engineer', 'an'], ['teacher', 'a'], ['actor', 'an'], ['nurse', 'a'], ['artist', 'an'], ['doctor', 'a'],
                ['electrician', 'an'], ['pilot', 'a'], ['architect', 'an'], ['waiter', 'a'], ['optician', 'an'],
                ['dentist', 'a']],
            pl: [['chairs', 'the'], ['new books', 'the'], ['umbrella', 'an'], ['extra chairs', 'the'],
                 ['old files', 'the'], ['apple', 'an'], ['clean cups', 'the']],
            r: [['newspaper', 'a'], ['email', 'an'], ['report', 'a'], ['old magazine', 'an'], ['letter', 'a'],
                ['article about it', 'an'], ['book', 'a']]
        }
    },

    'a1-demonstratives': {
        "family": "slot",
        "options": [
            "This",
            "That",
            "These",
            "Those"
        ],
        "frames": [
            {
                "t": "______ {a} here is mine.",
                "slot": "a",
                "level": "easy",
                "options": [
                    "This",
                    "That",
                    "These",
                    "Those"
                ]
            },
            {
                "t": "______ {b} here are mine.",
                "slot": "b",
                "level": "easy",
                "options": [
                    "This",
                    "That",
                    "These",
                    "Those"
                ]
            },
            {
                "t": "______ {c} over there is old.",
                "slot": "c",
                "level": "medium",
                "options": [
                    "This",
                    "That",
                    "These",
                    "Those"
                ]
            },
            {
                "t": "______ {d} over there are old.",
                "slot": "d",
                "level": "medium",
                "options": [
                    "This",
                    "That",
                    "These",
                    "Those"
                ]
            },
            {
                "t": "______ {e} here is yours.",
                "slot": "e",
                "level": "hard",
                "options": [
                    "This",
                    "That",
                    "These",
                    "Those"
                ]
            },
            {
                "t": "______ {f} over there are yours.",
                "slot": "f",
                "level": "hard",
                "options": [
                    "This",
                    "That",
                    "These",
                    "Those"
                ]
            },
            {
                "t": "Is ______ {g} here yours?",
                "slot": "g",
                "level": "medium",
                "options": [
                    "this",
                    "that",
                    "these",
                    "those"
                ]
            },
            {
                "t": "Are ______ {h} over there yours?",
                "slot": "h",
                "level": "hard",
                "options": [
                    "this",
                    "that",
                    "these",
                    "those"
                ]
            }
        ],
        "slots": {
            "a": [
                [
                    "book",
                    "This"
                ],
                [
                    "pen",
                    "This"
                ],
                [
                    "phone",
                    "This"
                ],
                [
                    "bag",
                    "This"
                ],
                [
                    "notebook",
                    "This"
                ],
                [
                    "laptop",
                    "This"
                ],
                [
                    "jacket",
                    "This"
                ]
            ],
            "b": [
                [
                    "books",
                    "These"
                ],
                [
                    "pens",
                    "These"
                ],
                [
                    "keys",
                    "These"
                ],
                [
                    "shoes",
                    "These"
                ],
                [
                    "bags",
                    "These"
                ],
                [
                    "files",
                    "These"
                ],
                [
                    "cups",
                    "These"
                ]
            ],
            "c": [
                [
                    "car",
                    "That"
                ],
                [
                    "house",
                    "That"
                ],
                [
                    "bike",
                    "That"
                ],
                [
                    "shop",
                    "That"
                ],
                [
                    "tree",
                    "That"
                ],
                [
                    "building",
                    "That"
                ]
            ],
            "d": [
                [
                    "cars",
                    "Those"
                ],
                [
                    "houses",
                    "Those"
                ],
                [
                    "bikes",
                    "Those"
                ],
                [
                    "shops",
                    "Those"
                ],
                [
                    "trees",
                    "Those"
                ],
                [
                    "buildings",
                    "Those"
                ]
            ],
            "e": [
                [
                    "umbrella",
                    "This"
                ],
                [
                    "jacket",
                    "This"
                ],
                [
                    "coat",
                    "This"
                ],
                [
                    "seat",
                    "This"
                ],
                [
                    "ticket",
                    "This"
                ]
            ],
            "f": [
                [
                    "suitcases",
                    "Those"
                ],
                [
                    "boxes",
                    "Those"
                ],
                [
                    "documents",
                    "Those"
                ],
                [
                    "files",
                    "Those"
                ],
                [
                    "seats",
                    "Those"
                ]
            ],
            "g": [
                [
                    "pen",
                    "this"
                ],
                [
                    "bag",
                    "this"
                ],
                [
                    "seat",
                    "this"
                ],
                [
                    "ticket",
                    "this"
                ]
            ],
            "h": [
                [
                    "books",
                    "those"
                ],
                [
                    "keys",
                    "those"
                ],
                [
                    "bags",
                    "those"
                ],
                [
                    "tickets",
                    "those"
                ]
            ]
        }
    },

    'a1-present-simple': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ every day.",
                "form": "third",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ],
                "filter": "third"
            },
            {
                "t": "SUBJ ______ every day.",
                "form": "base",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ],
                "filter": "plural"
            },
            {
                "t": "SUBJ ______ on Sundays.",
                "form": "third",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ],
                "filter": "third"
            },
            {
                "t": "SUBJ ______ on Sundays.",
                "form": "base",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ],
                "filter": "plural"
            },
            {
                "t": "SUBJ ______ after work.",
                "form": "third",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ],
                "filter": "third"
            }
        ]
    },

    'a1-have-got': {
        family: 'verb',
        verbCount: 20,
        frames: [
            { t: 'SUBJ ______ a new phone.', form: 'have_got', level: 'easy' },
            { t: 'SUBJ ______ two brothers.', form: 'have_got', level: 'easy' },
            { t: 'SUBJ ______ a big garden.', form: 'have_got', level: 'medium' },
            { t: 'SUBJ ______ enough time today.', form: 'have_got', level: 'medium' },
            { t: 'SUBJ ______ any questions about it.', form: 'have_got', level: 'hard' },
            { t: 'SUBJ ______ a meeting at ten.', form: 'have_got', level: 'hard' }
        ]
    },

    'a1-there-is': {
        "family": "slot",
        "options": [
            "is",
            "are",
            "was"
        ],
        "frames": [
            {
                "t": "There ______ {n} on the table.",
                "slot": "n",
                "level": "easy"
            },
            {
                "t": "There ______ {n} in the garden.",
                "slot": "g",
                "level": "medium"
            },
            {
                "t": "There ______ {n} in the fridge.",
                "slot": "f",
                "level": "hard"
            },
            {
                "t": "There ______ {n2} in the box.",
                "slot": "n2",
                "level": "easy"
            },
            {
                "t": "There ______ {g2} near the door.",
                "slot": "g2",
                "level": "medium"
            },
            {
                "t": "There ______ {n3} on the shelf.",
                "slot": "n3",
                "level": "medium"
            }
        ],
        "slots": {
            "n": [
                [
                    "a book",
                    "is"
                ],
                [
                    "two books",
                    "are"
                ],
                [
                    "a lamp",
                    "is"
                ],
                [
                    "some chairs",
                    "are"
                ],
                [
                    "a pen",
                    "is"
                ],
                [
                    "three cups",
                    "are"
                ],
                [
                    "a laptop",
                    "is"
                ],
                [
                    "several folders",
                    "are"
                ],
                [
                    "a phone",
                    "is"
                ],
                [
                    "four plates",
                    "are"
                ],
                [
                    "a bottle",
                    "is"
                ],
                [
                    "some papers",
                    "are"
                ],
                [
                    "a clock",
                    "is"
                ],
                [
                    "two monitors",
                    "are"
                ]
            ],
            "g": [
                [
                    "a tree",
                    "is"
                ],
                [
                    "many flowers",
                    "are"
                ],
                [
                    "a dog",
                    "is"
                ],
                [
                    "some children",
                    "are"
                ],
                [
                    "a bench",
                    "is"
                ],
                [
                    "three birds",
                    "are"
                ],
                [
                    "a bicycle",
                    "is"
                ],
                [
                    "some stones",
                    "are"
                ],
                [
                    "a fountain",
                    "is"
                ],
                [
                    "two cats",
                    "are"
                ]
            ],
            "f": [
                [
                    "some milk",
                    "is"
                ],
                [
                    "two apples",
                    "are"
                ],
                [
                    "a bottle of water",
                    "is"
                ],
                [
                    "some eggs",
                    "are"
                ],
                [
                    "a cake",
                    "is"
                ],
                [
                    "three lemons",
                    "are"
                ],
                [
                    "some cheese",
                    "is"
                ],
                [
                    "two boxes",
                    "are"
                ]
            ],
            "n2": [
                [
                    "a pen",
                    "is"
                ],
                [
                    "two pens",
                    "are"
                ],
                [
                    "a notebook",
                    "is"
                ],
                [
                    "some papers",
                    "are"
                ],
                [
                    "a stapler",
                    "is"
                ],
                [
                    "four files",
                    "are"
                ],
                [
                    "a marker",
                    "is"
                ],
                [
                    "some clips",
                    "are"
                ]
            ],
            "g2": [
                [
                    "a mat",
                    "is"
                ],
                [
                    "two bags",
                    "are"
                ],
                [
                    "a chair",
                    "is"
                ],
                [
                    "some shoes",
                    "are"
                ],
                [
                    "a plant",
                    "is"
                ],
                [
                    "three boxes",
                    "are"
                ],
                [
                    "an umbrella",
                    "is"
                ],
                [
                    "some coats",
                    "are"
                ]
            ],
            "n3": [
                [
                    "a folder",
                    "is"
                ],
                [
                    "two folders",
                    "are"
                ],
                [
                    "a printer",
                    "is"
                ],
                [
                    "some cables",
                    "are"
                ],
                [
                    "a calendar",
                    "is"
                ],
                [
                    "three markers",
                    "are"
                ],
                [
                    "a dictionary",
                    "is"
                ],
                [
                    "some envelopes",
                    "are"
                ]
            ]
        }
    },

    'a1-can': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ {v} very well.",
                "form": "can",
                "level": "easy",
                "verbs": [
                    "swim",
                    "drive",
                    "cook",
                    "sing",
                    "dance",
                    "run",
                    "read",
                    "write",
                    "play",
                    "draw"
                ]
            },
            {
                "t": "SUBJ ______ {v} quite fast.",
                "form": "can",
                "level": "medium",
                "verbs": [
                    "swim",
                    "drive",
                    "run",
                    "read",
                    "write",
                    "cook",
                    "type",
                    "walk"
                ]
            },
            {
                "t": "SUBJ ______ {v} at all.",
                "form": "cant",
                "level": "hard",
                "verbs": [
                    "swim",
                    "drive",
                    "cook",
                    "sing",
                    "dance",
                    "run"
                ]
            }
        ]
    },

    'a1-present-continuous': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ now.",
                "form": "continuous",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "Look! SUBJ ______ at the moment.",
                "form": "continuous",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ these days.",
                "form": "continuous",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'a1-prepositions': {
        family: 'slot',
        options: ['in', 'on', 'at'],
        frames: [
            { t: 'The meeting is ______ {t}.', slot: 't', level: 'easy' },
            { t: 'She lives ______ {p}.', slot: 'p', level: 'medium' },
            { t: 'I will see you ______ {d}.', slot: 'd', level: 'hard' },
            { t: 'The keys are ______ {p2}.', slot: 'p2', level: 'medium' },
            { t: 'We met ______ {t2}.', slot: 't2', level: 'hard' }
        ],
        slots: {
            t: [['Monday', 'on'], ['seven o clock', 'at'], ['2026', 'in'], ['the morning', 'in'], ['Friday', 'on'],
                ['night', 'at'], ['summer', 'in'], ['noon', 'at'], ['December', 'in'], ['Tuesday afternoon', 'on'],
                ['midnight', 'at'], ['spring', 'in'], ['1 May', 'on'], ['the weekend', 'at']],
            p: [['Cairo', 'in'], ['the table', 'on'], ['home', 'at'], ['the bus stop', 'at'], ['Egypt', 'in'], ['the wall', 'on'],
                ['the office', 'at'], ['the drawer', 'in'], ['the floor', 'on'], ['Alexandria', 'in'], ['work', 'at'], ['the shelf', 'on']],
            d: [['the weekend', 'at'], ['Monday morning', 'on'], ['two weeks', 'in'], ['the evening', 'in'],
                ['Friday night', 'on'], ['a few minutes', 'in'], ['2019', 'in'], ['Sunday', 'on']],
            p2: [['the drawer', 'in'], ['the hook', 'on'], ['the desk', 'on'], ['the bag', 'in'], ['the door', 'at'], ['the corner', 'in']],
            t2: [['noon', 'at'], ['Monday', 'on'], ['2018', 'in'], ['night', 'at'], ['the morning', 'in'], ['Friday', 'on']]
        }
    },
'a2-past-simple': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ yesterday.",
                "form": "past",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ last week.",
                "form": "past",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ two days ago.",
                "form": "past",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "Last year SUBJ ______ a lot.",
                "form": "past",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ before the meeting.",
                "form": "past",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'a2-past-continuous': {
        "family": "verb",
        "frames": [
            {
                "t": "At eight last night SUBJ ______.",
                "form": "past_continuous",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "While I was cooking, SUBJ ______.",
                "form": "past_continuous",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ when the phone rang.",
                "form": "past_continuous",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'a2-present-perfect': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ already.",
                "form": "perfect",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ before.",
                "form": "perfect",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ three times this week.",
                "form": "perfect",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ a lot this year.",
                "form": "perfect",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'a2-going-to': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ next month.",
                "form": "going_to",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ after the meeting.",
                "form": "going_to",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ tomorrow morning.",
                "form": "going_to",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ soon.",
                "form": "going_to",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'a2-will': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ later.",
                "form": "will",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "Don't worry, SUBJ ______.",
                "form": "will",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "I think SUBJ ______ tomorrow.",
                "form": "will",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ soon.",
                "form": "will",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'a2-comparatives': {
        family: 'compare',
        frames: [
            { t: 'This one is ______ than that one.', form: 'comparative', level: 'easy' },
            { t: 'It is the ______ in the shop.', form: 'superlative', level: 'medium' },
            { t: 'The new model is ______ than the old one.', form: 'comparative', level: 'hard' }
        ],
        adjectives: [
            ['cheap', 'cheaper', 'cheapest', 'easy'],
            ['big', 'bigger', 'biggest', 'easy'],
            ['small', 'smaller', 'smallest', 'easy'],
            ['fast', 'faster', 'fastest', 'easy'],
            ['old', 'older', 'oldest', 'easy'],
            ['expensive', 'more expensive', 'most expensive', 'medium'],
            ['interesting', 'more interesting', 'most interesting', 'medium'],
            ['difficult', 'more difficult', 'most difficult', 'medium'],
            ['comfortable', 'more comfortable', 'most comfortable', 'medium'],
            ['good', 'better', 'best', 'hard'],
            ['bad', 'worse', 'worst', 'hard'],
            ['far', 'further', 'furthest', 'hard'],
            ['busy', 'busier', 'busiest', 'medium'],
            ['easy', 'easier', 'easiest', 'medium'],
            ['quiet', 'quieter', 'quietest', 'hard']
        ]
    },

    'a2-quantifiers': {
        "family": "slot",
        "options": [
            "some",
            "any",
            "much",
            "many"
        ],
        "frames": [
            {
                "t": "There isn't ______ {n} left.",
                "slot": "n",
                "level": "easy",
                "options": [
                    "much",
                    "many",
                    "some"
                ]
            },
            {
                "t": "How ______ {n2} do we need?",
                "slot": "n2",
                "level": "medium",
                "options": [
                    "much",
                    "many",
                    "any"
                ]
            },
            {
                "t": "I have ______ {q} about it.",
                "slot": "q",
                "level": "easy",
                "options": [
                    "some",
                    "any",
                    "much"
                ]
            },
            {
                "t": "Do you have ______ {m} with you?",
                "slot": "m",
                "level": "medium",
                "options": [
                    "some",
                    "any",
                    "many"
                ]
            },
            {
                "t": "We do not have ______ {m2} left.",
                "slot": "m2",
                "level": "easy",
                "options": [
                    "much",
                    "many",
                    "some"
                ]
            },
            {
                "t": "There are not ______ {m3} in the room.",
                "slot": "m3",
                "level": "medium",
                "options": [
                    "much",
                    "many",
                    "any"
                ]
            },
            {
                "t": "How ______ {m4} do we need?",
                "slot": "m4",
                "level": "easy",
                "options": [
                    "much",
                    "many",
                    "any"
                ]
            },
            {
                "t": "There is not ______ {h} in the fridge.",
                "slot": "h",
                "level": "hard",
                "options": [
                    "much",
                    "many",
                    "some"
                ]
            },
            {
                "t": "There are not ______ {h2} on the list.",
                "slot": "h2",
                "level": "hard",
                "options": [
                    "much",
                    "many",
                    "any"
                ]
            }
        ],
        "slots": {
            "n": [
                [
                    "milk",
                    "much"
                ],
                [
                    "water",
                    "much"
                ],
                [
                    "time",
                    "much"
                ],
                [
                    "sugar",
                    "much"
                ],
                [
                    "bread",
                    "much"
                ],
                [
                    "coffee",
                    "much"
                ],
                [
                    "rice",
                    "much"
                ],
                [
                    "salt",
                    "much"
                ],
                [
                    "juice",
                    "much"
                ],
                [
                    "cheese",
                    "much"
                ]
            ],
            "n2": [
                [
                    "eggs",
                    "many"
                ],
                [
                    "apples",
                    "many"
                ],
                [
                    "chairs",
                    "many"
                ],
                [
                    "students",
                    "many"
                ],
                [
                    "bottles",
                    "many"
                ],
                [
                    "tickets",
                    "many"
                ],
                [
                    "people",
                    "many"
                ],
                [
                    "plates",
                    "many"
                ],
                [
                    "boxes",
                    "many"
                ]
            ],
            "q": [
                [
                    "questions",
                    "some"
                ],
                [
                    "problems",
                    "some"
                ],
                [
                    "doubts",
                    "some"
                ],
                [
                    "comments",
                    "some"
                ],
                [
                    "ideas",
                    "some"
                ],
                [
                    "examples",
                    "some"
                ],
                [
                    "notes",
                    "some"
                ]
            ],
            "m": [
                [
                    "money",
                    "any"
                ],
                [
                    "cash",
                    "any"
                ],
                [
                    "change",
                    "any"
                ],
                [
                    "coins",
                    "any"
                ],
                [
                    "notes",
                    "any"
                ]
            ],
            "m2": [
                [
                    "time",
                    "much"
                ],
                [
                    "sugar",
                    "much"
                ],
                [
                    "milk",
                    "much"
                ],
                [
                    "information",
                    "much"
                ],
                [
                    "bread",
                    "much"
                ],
                [
                    "coffee",
                    "much"
                ],
                [
                    "rice",
                    "much"
                ],
                [
                    "oil",
                    "much"
                ]
            ],
            "m3": [
                [
                    "chairs",
                    "many"
                ],
                [
                    "tables",
                    "many"
                ],
                [
                    "people",
                    "many"
                ],
                [
                    "tickets",
                    "many"
                ],
                [
                    "bottles",
                    "many"
                ],
                [
                    "plates",
                    "many"
                ],
                [
                    "seats",
                    "many"
                ]
            ],
            "m4": [
                [
                    "water",
                    "much"
                ],
                [
                    "rice",
                    "much"
                ],
                [
                    "oil",
                    "much"
                ],
                [
                    "flour",
                    "much"
                ],
                [
                    "juice",
                    "much"
                ],
                [
                    "milk",
                    "much"
                ],
                [
                    "sugar",
                    "much"
                ],
                [
                    "salt",
                    "much"
                ]
            ],
            "h": [
                [
                    "milk",
                    "much"
                ],
                [
                    "butter",
                    "much"
                ],
                [
                    "cheese",
                    "much"
                ],
                [
                    "juice",
                    "much"
                ],
                [
                    "bread",
                    "much"
                ],
                [
                    "rice",
                    "much"
                ]
            ],
            "h2": [
                [
                    "names",
                    "many"
                ],
                [
                    "numbers",
                    "many"
                ],
                [
                    "items",
                    "many"
                ],
                [
                    "tasks",
                    "many"
                ],
                [
                    "entries",
                    "many"
                ]
            ]
        }
    },

    'a2-should': {
        "family": "verb",
        "frames": [
            {
                "t": "You ______ {v} the doctor.",
                "form": "should",
                "level": "easy",
                "verbs": [
                    "see",
                    "call",
                    "visit",
                    "ask",
                    "contact"
                ]
            },
            {
                "t": "You ______ {v} me about it.",
                "form": "should",
                "level": "easy",
                "verbs": [
                    "tell",
                    "ask",
                    "call",
                    "contact"
                ]
            },
            {
                "t": "He ______ {v} his manager about it.",
                "form": "should",
                "level": "medium",
                "verbs": [
                    "tell",
                    "ask",
                    "call",
                    "contact"
                ]
            },
            {
                "t": "You ______ {v} so late at night.",
                "form": "shouldnt",
                "level": "hard",
                "verbs": [
                    "call",
                    "work",
                    "travel",
                    "drive"
                ]
            },
            {
                "t": "You ______ {v} it again tomorrow.",
                "form": "should",
                "level": "medium",
                "verbs": [
                    "do",
                    "check",
                    "read",
                    "review",
                    "try"
                ]
            },
            {
                "t": "SUBJ ______ {v} the report before Friday.",
                "form": "should",
                "level": "medium",
                "verbs": [
                    "read",
                    "check",
                    "review",
                    "finish",
                    "send"
                ]
            },
            {
                "t": "SUBJ ______ {v} more often.",
                "form": "should",
                "level": "easy",
                "verbs": [
                    "call",
                    "visit",
                    "rest",
                    "practise",
                    "read",
                    "write"
                ]
            },
            {
                "t": "SUBJ ______ {v} so much coffee.",
                "form": "shouldnt",
                "level": "hard",
                "verbs": [
                    "drink",
                    "buy",
                    "order"
                ]
            },
            {
                "t": "SUBJ ______ {v} the instructions first.",
                "form": "should",
                "level": "medium",
                "verbs": [
                    "read",
                    "check",
                    "review"
                ]
            }
        ]
    },

    'a2-have-to': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ today.",
                "form": "have_to",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ before Friday.",
                "form": "have_to",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ again tomorrow.",
                "form": "have_to",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ every morning.",
                "form": "have_to",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'a2-first-conditional': {
        "family": "verb",
        "frames": [
            {
                "t": "If it rains, SUBJ ______ at home.",
                "form": "will",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "If you study, SUBJ ______ harder.",
                "form": "will",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "If we leave now, SUBJ ______ early.",
                "form": "will",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "If he calls, SUBJ ______.",
                "form": "will",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },
'b1-present-perfect-continuous': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ since morning.",
                "form": "perfect_continuous",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ for two hours.",
                "form": "perfect_continuous",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ all day.",
                "form": "perfect_continuous",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'b1-past-perfect': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ before we arrived.",
                "form": "past_perfect",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "By the time I called, SUBJ ______.",
                "form": "past_perfect",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ already when we met.",
                "form": "past_perfect",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ a lot by then.",
                "form": "past_perfect",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'b1-second-conditional': {
        "family": "verb",
        "frames": [
            {
                "t": "If SUBJ ______ harder, they would win.",
                "form": "past",
                "level": "easy",
                "verbs": [
                    "study",
                    "work",
                    "try",
                    "practise",
                    "train"
                ]
            },
            {
                "t": "They would help if SUBJ ______ more.",
                "form": "past",
                "level": "medium",
                "verbs": [
                    "ask",
                    "try",
                    "practise",
                    "study",
                    "work"
                ]
            },
            {
                "t": "If SUBJ ______ more, they would improve.",
                "form": "past",
                "level": "hard",
                "verbs": [
                    "practise",
                    "study",
                    "train",
                    "work"
                ]
            },
            {
                "t": "If SUBJ ______ earlier, we would catch the train.",
                "form": "past",
                "level": "easy",
                "verbs": [
                    "start",
                    "arrive",
                    "finish"
                ]
            },
            {
                "t": "We would go if SUBJ ______ us.",
                "form": "past",
                "level": "medium",
                "verbs": [
                    "call",
                    "ask",
                    "contact",
                    "visit"
                ]
            },
            {
                "t": "If SUBJ ______ the report, we would finish today.",
                "form": "past",
                "level": "hard",
                "verbs": [
                    "check",
                    "read",
                    "review",
                    "send"
                ]
            }
        ]
    },

    'b1-passive': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ by the team.",
                "form": "passive_past",
                "level": "easy",
                "verbs": [
                    "write",
                    "send",
                    "finish",
                    "check",
                    "read"
                ]
            },
            {
                "t": "SUBJ ______ every morning.",
                "form": "passive_present",
                "level": "medium",
                "verbs": [
                    "clean",
                    "open",
                    "check"
                ]
            },
            {
                "t": "SUBJ ______ before the meeting started.",
                "form": "passive_past",
                "level": "hard",
                "verbs": [
                    "write",
                    "send",
                    "read",
                    "check"
                ]
            },
            {
                "t": "SUBJ ______ yesterday.",
                "form": "passive_past",
                "level": "medium",
                "verbs": [
                    "write",
                    "send",
                    "read",
                    "find"
                ]
            },
            {
                "t": "SUBJ ______ every month.",
                "form": "passive_present",
                "level": "medium",
                "verbs": [
                    "clean",
                    "open",
                    "fix"
                ]
            }
        ],
        "subjectList": [
            {
                "text": "The report",
                "third": true,
                "plural": false,
                "be": "is",
                "bePast": "was"
            },
            {
                "text": "The email",
                "third": true,
                "plural": false,
                "be": "is",
                "bePast": "was"
            },
            {
                "text": "The car",
                "third": true,
                "plural": false,
                "be": "is",
                "bePast": "was"
            },
            {
                "text": "The office",
                "third": true,
                "plural": false,
                "be": "is",
                "bePast": "was"
            },
            {
                "text": "The windows",
                "third": false,
                "plural": true,
                "be": "are",
                "bePast": "were"
            },
            {
                "text": "The letters",
                "third": false,
                "plural": true,
                "be": "are",
                "bePast": "were"
            },
            {
                "text": "The documents",
                "third": false,
                "plural": true,
                "be": "are",
                "bePast": "were"
            }
        ]
    },

    'b1-reported-speech': {
        "family": "verb",
        "frames": [
            {
                "t": "She said she ______ a lot.",
                "form": "past_perfect",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "He told me he ______ every day.",
                "form": "past_perfect",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "They said they ______ the next day.",
                "form": "past_perfect",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "She said she ______ the report.",
                "form": "past_perfect",
                "level": "medium",
                "verbs": [
                    "write",
                    "read",
                    "send",
                    "finish",
                    "check"
                ]
            },
            {
                "t": "He said he ______ the file.",
                "form": "past_perfect",
                "level": "medium",
                "verbs": [
                    "write",
                    "read",
                    "send",
                    "check"
                ]
            },
            {
                "t": "She told me she ______ in Cairo.",
                "form": "past_perfect",
                "level": "easy",
                "verbs": [
                    "live",
                    "work",
                    "study",
                    "teach"
                ]
            },
            {
                "t": "They said they ______ the email already.",
                "form": "past_perfect",
                "level": "hard",
                "verbs": [
                    "read",
                    "send",
                    "write",
                    "check"
                ]
            },
            {
                "t": "He told me he ______ the news.",
                "form": "past_perfect",
                "level": "medium",
                "verbs": [
                    "read",
                    "check"
                ]
            },
            {
                "t": "She said she ______ for two hours.",
                "form": "past_perfect",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "rest"
                ]
            }
        ]
    },

    'b1-relative-clauses': {
        "family": "slot",
        "options": [
            "who",
            "which",
            "whose"
        ],
        "frames": [
            {
                "t": "The {p} ______ works here is very kind.",
                "slot": "p",
                "level": "easy",
                "options": [
                    "who",
                    "which",
                    "whose"
                ]
            },
            {
                "t": "The {t} ______ I bought is very good.",
                "slot": "t",
                "level": "medium",
                "options": [
                    "who",
                    "which",
                    "whose"
                ]
            },
            {
                "t": "That is the {o} ______ car was stolen.",
                "slot": "o",
                "level": "hard",
                "options": [
                    "who",
                    "which",
                    "whose"
                ]
            },
            {
                "t": "The {t2} ______ I use every day is very old.",
                "slot": "t2",
                "level": "medium",
                "options": [
                    "who",
                    "which",
                    "whose"
                ]
            },
            {
                "t": "The {p2} ______ I met yesterday was very helpful.",
                "slot": "p2",
                "level": "hard",
                "options": [
                    "who",
                    "which",
                    "whose"
                ]
            },
            {
                "t": "The {t3} ______ I ordered has not arrived.",
                "slot": "t3",
                "level": "easy",
                "options": [
                    "who",
                    "which",
                    "whose"
                ]
            }
        ],
        "slots": {
            "p": [
                [
                    "teacher",
                    "who"
                ],
                [
                    "doctor",
                    "who"
                ],
                [
                    "man",
                    "who"
                ],
                [
                    "woman",
                    "who"
                ],
                [
                    "engineer",
                    "who"
                ],
                [
                    "student",
                    "who"
                ],
                [
                    "manager",
                    "who"
                ],
                [
                    "driver",
                    "who"
                ],
                [
                    "receptionist",
                    "who"
                ]
            ],
            "t": [
                [
                    "book",
                    "which"
                ],
                [
                    "car",
                    "which"
                ],
                [
                    "phone",
                    "which"
                ],
                [
                    "laptop",
                    "which"
                ],
                [
                    "jacket",
                    "which"
                ],
                [
                    "camera",
                    "which"
                ],
                [
                    "desk",
                    "which"
                ],
                [
                    "bicycle",
                    "which"
                ],
                [
                    "watch",
                    "which"
                ]
            ],
            "o": [
                [
                    "man",
                    "whose"
                ],
                [
                    "woman",
                    "whose"
                ],
                [
                    "student",
                    "whose"
                ],
                [
                    "neighbour",
                    "whose"
                ],
                [
                    "colleague",
                    "whose"
                ],
                [
                    "driver",
                    "whose"
                ],
                [
                    "teacher",
                    "whose"
                ]
            ],
            "t2": [
                [
                    "laptop",
                    "which"
                ],
                [
                    "phone",
                    "which"
                ],
                [
                    "bicycle",
                    "which"
                ],
                [
                    "camera",
                    "which"
                ],
                [
                    "watch",
                    "which"
                ],
                [
                    "keyboard",
                    "which"
                ],
                [
                    "headset",
                    "which"
                ]
            ],
            "p2": [
                [
                    "doctor",
                    "who"
                ],
                [
                    "teacher",
                    "who"
                ],
                [
                    "driver",
                    "who"
                ],
                [
                    "engineer",
                    "who"
                ],
                [
                    "student",
                    "who"
                ],
                [
                    "client",
                    "who"
                ],
                [
                    "designer",
                    "who"
                ]
            ],
            "t3": [
                [
                    "package",
                    "which"
                ],
                [
                    "book",
                    "which"
                ],
                [
                    "chair",
                    "which"
                ],
                [
                    "monitor",
                    "which"
                ],
                [
                    "jacket",
                    "which"
                ],
                [
                    "printer",
                    "which"
                ],
                [
                    "table",
                    "which"
                ]
            ]
        }
    },

    'b1-modals-deduction': {
        "family": "slot",
        "options": [
            "must",
            "might",
            "can't"
        ],
        "frames": [
            {
                "t": "{c}. He ______ be at home.",
                "slot": "c",
                "level": "easy"
            },
            {
                "t": "{c2}. She ______ be at work.",
                "slot": "c2",
                "level": "medium"
            },
            {
                "t": "{c3}. They ______ be late.",
                "slot": "c3",
                "level": "hard"
            },
            {
                "t": "{c4}. It ______ be true.",
                "slot": "c4",
                "level": "medium"
            },
            {
                "t": "{c5}. They ______ be at home.",
                "slot": "c5",
                "level": "hard"
            },
            {
                "t": "{c6}. She ______ be the new manager.",
                "slot": "c6",
                "level": "easy"
            }
        ],
        "slots": {
            "c": [
                [
                    "His car is outside",
                    "must"
                ],
                [
                    "I am not sure",
                    "might"
                ],
                [
                    "He is in another city",
                    "can't"
                ],
                [
                    "The lights are on",
                    "must"
                ],
                [
                    "It is possible that he is out",
                    "might"
                ],
                [
                    "He is in hospital",
                    "can't"
                ],
                [
                    "I can hear his voice",
                    "must"
                ]
            ],
            "c2": [
                [
                    "Her coat is on the chair",
                    "must"
                ],
                [
                    "I am not sure",
                    "might"
                ],
                [
                    "She is on holiday abroad",
                    "can't"
                ],
                [
                    "Her office light is on",
                    "must"
                ],
                [
                    "It is possible",
                    "might"
                ],
                [
                    "She has a meeting at nine",
                    "must"
                ],
                [
                    "She is at home with a fever",
                    "can't"
                ]
            ],
            "c3": [
                [
                    "They missed the train",
                    "must"
                ],
                [
                    "I am not sure",
                    "might"
                ],
                [
                    "They arrived an hour ago",
                    "can't"
                ],
                [
                    "Their car broke down",
                    "must"
                ],
                [
                    "Perhaps",
                    "might"
                ],
                [
                    "They left only ten minutes ago",
                    "must"
                ],
                [
                    "They are already in the room",
                    "can't"
                ]
            ],
            "c4": [
                [
                    "The story sounds impossible",
                    "can't"
                ],
                [
                    "Everyone is talking about it",
                    "must"
                ],
                [
                    "I am not sure",
                    "might"
                ],
                [
                    "Nobody has seen it happen",
                    "can't"
                ],
                [
                    "Two people confirmed it",
                    "must"
                ],
                [
                    "Some people say so",
                    "might"
                ],
                [
                    "The dates do not match",
                    "can't"
                ]
            ],
            "c5": [
                [
                    "Their car is in the drive",
                    "must"
                ],
                [
                    "I am not sure",
                    "might"
                ],
                [
                    "They are on holiday abroad",
                    "can't"
                ],
                [
                    "I can hear music",
                    "must"
                ],
                [
                    "Perhaps",
                    "might"
                ],
                [
                    "They are at the airport",
                    "can't"
                ],
                [
                    "The lights are on",
                    "must"
                ]
            ],
            "c6": [
                [
                    "Her name is on the door",
                    "must"
                ],
                [
                    "I am not sure",
                    "might"
                ],
                [
                    "She said she works elsewhere",
                    "can't"
                ],
                [
                    "She has the office keys",
                    "must"
                ],
                [
                    "I have not met her yet",
                    "might"
                ],
                [
                    "She is only visiting for a week",
                    "can't"
                ],
                [
                    "The staff call her the boss",
                    "must"
                ]
            ]
        }
    },

    'b1-gerund-infinitive': {
        "family": "verb",
        "frames": [
            {
                "t": "I enjoy ______.",
                "form": "ing",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "I decided ______.",
                "form": "to_base",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "They avoided ______.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "We hope ______ soon.",
                "form": "to_base",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "She finished ______.",
                "form": "ing",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "He promised ______.",
                "form": "to_base",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "We kept ______.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'b1-so-such': {
        "family": "slot",
        "options": [
            "so",
            "such",
            "too"
        ],
        "frames": [
            {
                "t": "The film was ______ {a} that we watched it twice.",
                "slot": "a",
                "level": "easy"
            },
            {
                "t": "It was ______ {n} that nobody went out.",
                "slot": "n",
                "level": "medium"
            },
            {
                "t": "The test was ______ {a2} that many failed.",
                "slot": "a2",
                "level": "hard"
            },
            {
                "t": "It was ______ {n2} that we left early.",
                "slot": "n2",
                "level": "medium"
            },
            {
                "t": "She is ______ {a3} that everyone likes her.",
                "slot": "a3",
                "level": "hard"
            },
            {
                "t": "The room was ______ {a4} that we could not work.",
                "slot": "a4",
                "level": "easy"
            }
        ],
        "slots": {
            "a": [
                [
                    "good",
                    "so"
                ],
                [
                    "long",
                    "so"
                ],
                [
                    "boring",
                    "so"
                ],
                [
                    "funny",
                    "so"
                ],
                [
                    "slow",
                    "so"
                ],
                [
                    "moving",
                    "so"
                ],
                [
                    "sad",
                    "so"
                ]
            ],
            "n": [
                [
                    "a hot day",
                    "such"
                ],
                [
                    "a difficult question",
                    "such"
                ],
                [
                    "a long journey",
                    "such"
                ],
                [
                    "a good idea",
                    "such"
                ],
                [
                    "a noisy street",
                    "such"
                ],
                [
                    "an easy task",
                    "such"
                ],
                [
                    "a hard week",
                    "such"
                ]
            ],
            "a2": [
                [
                    "difficult",
                    "so"
                ],
                [
                    "easy",
                    "so"
                ],
                [
                    "confusing",
                    "so"
                ],
                [
                    "short",
                    "so"
                ],
                [
                    "hard",
                    "so"
                ],
                [
                    "long",
                    "so"
                ],
                [
                    "tricky",
                    "so"
                ]
            ],
            "n2": [
                [
                    "a long meeting",
                    "such"
                ],
                [
                    "a boring film",
                    "such"
                ],
                [
                    "a cold day",
                    "such"
                ],
                [
                    "a good result",
                    "such"
                ],
                [
                    "a strange story",
                    "such"
                ],
                [
                    "a heavy bag",
                    "such"
                ],
                [
                    "a busy week",
                    "such"
                ]
            ],
            "a3": [
                [
                    "kind",
                    "so"
                ],
                [
                    "patient",
                    "so"
                ],
                [
                    "helpful",
                    "so"
                ],
                [
                    "friendly",
                    "so"
                ],
                [
                    "calm",
                    "so"
                ],
                [
                    "generous",
                    "so"
                ],
                [
                    "gentle",
                    "so"
                ]
            ],
            "a4": [
                [
                    "noisy",
                    "so"
                ],
                [
                    "hot",
                    "so"
                ],
                [
                    "dark",
                    "so"
                ],
                [
                    "small",
                    "so"
                ],
                [
                    "cold",
                    "so"
                ],
                [
                    "crowded",
                    "so"
                ],
                [
                    "dusty",
                    "so"
                ]
            ]
        }
    },

    'b1-used-to': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ every Friday.",
                "form": "used_to",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "SUBJ ______ in Cairo.",
                "form": "used_to",
                "level": "medium",
                "verbs": [
                    "live",
                    "work",
                    "study",
                    "teach"
                ]
            },
            {
                "t": "SUBJ ______ a lot when we were young.",
                "form": "used_to",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'b1-question-tags': {
        "family": "slot",
        "options": [
            "aren't you",
            "don't you",
            "are you",
            "does she",
            "doesn't she",
            "will they"
        ],
        "frames": [
            {
                "t": "{s}, ______?",
                "slot": "s",
                "level": "easy"
            },
            {
                "t": "{s2}, ______?",
                "slot": "s2",
                "level": "medium"
            },
            {
                "t": "{s3}, ______?",
                "slot": "s3",
                "level": "hard"
            },
            {
                "t": "{s4}, ______?",
                "slot": "s4",
                "level": "medium"
            },
            {
                "t": "{s5}, ______?",
                "slot": "s5",
                "level": "hard"
            },
            {
                "t": "{s6}, ______?",
                "slot": "s6",
                "level": "easy"
            }
        ],
        "slots": {
            "s": [
                [
                    "You are coming",
                    "aren't you"
                ],
                [
                    "You like coffee",
                    "don't you"
                ],
                [
                    "She works here",
                    "doesn't she"
                ],
                [
                    "They are ready",
                    "aren't they"
                ],
                [
                    "He called you",
                    "didn't he"
                ],
                [
                    "You speak Arabic",
                    "don't you"
                ],
                [
                    "It looks nice",
                    "doesn't it"
                ]
            ],
            "s2": [
                [
                    "She does not like coffee",
                    "does she"
                ],
                [
                    "They won't be late",
                    "will they"
                ],
                [
                    "You are not tired",
                    "are you"
                ],
                [
                    "He has not finished",
                    "has he"
                ],
                [
                    "It is not raining",
                    "is it"
                ],
                [
                    "We are not late",
                    "are we"
                ],
                [
                    "She did not call",
                    "did she"
                ]
            ],
            "s3": [
                [
                    "You have met her",
                    "haven't you"
                ],
                [
                    "They were at the party",
                    "weren't they"
                ],
                [
                    "She can drive",
                    "can't she"
                ],
                [
                    "We should go",
                    "shouldn't we"
                ],
                [
                    "He will help",
                    "won't he"
                ],
                [
                    "You had finished",
                    "hadn't you"
                ],
                [
                    "They could see us",
                    "couldn't they"
                ]
            ],
            "s4": [
                [
                    "You work here",
                    "don't you"
                ],
                [
                    "She is a doctor",
                    "isn't she"
                ],
                [
                    "They live nearby",
                    "don't they"
                ],
                [
                    "He was late",
                    "wasn't he"
                ],
                [
                    "You can help",
                    "can't you"
                ],
                [
                    "It takes time",
                    "doesn't it"
                ],
                [
                    "We should ask",
                    "shouldn't we"
                ]
            ],
            "s5": [
                [
                    "It is not far",
                    "is it"
                ],
                [
                    "You will not tell anyone",
                    "will you"
                ],
                [
                    "She has not called",
                    "has she"
                ],
                [
                    "They were not invited",
                    "were they"
                ],
                [
                    "He does not drive",
                    "does he"
                ],
                [
                    "We cannot stay",
                    "can we"
                ],
                [
                    "You have not eaten",
                    "have you"
                ]
            ],
            "s6": [
                [
                    "You are ready",
                    "aren't you"
                ],
                [
                    "He works here",
                    "doesn't he"
                ],
                [
                    "They called",
                    "didn't they"
                ],
                [
                    "She can help",
                    "can't she"
                ],
                [
                    "It is cold",
                    "isn't it"
                ],
                [
                    "We have time",
                    "haven't we"
                ],
                [
                    "You saw him",
                    "didn't you"
                ]
            ]
        }
    },

    'b1-future-forms': {
        "family": "verb",
        "frames": [
            {
                "t": "This time tomorrow SUBJ ______.",
                "form": "future_continuous",
                "level": "easy",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "By June SUBJ ______.",
                "form": "future_perfect",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "Do not call at eight, SUBJ ______ then.",
                "form": "future_continuous",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            },
            {
                "t": "By next week SUBJ ______.",
                "form": "future_perfect",
                "level": "medium",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },
'b2-no-point-in': {
        "family": "verb",
        "frames": [
            {
                "t": "There is no point in ______ about it now.",
                "form": "ing",
                "level": "easy",
                "verbs": [
                    "worry",
                    "complain",
                    "argue",
                    "talk",
                    "think",
                    "panic"
                ]
            },
            {
                "t": "There is no point in ______ him again.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "ask",
                    "call",
                    "push",
                    "contact"
                ]
            },
            {
                "t": "Is there any point in ______ about the decision?",
                "form": "ing",
                "level": "hard",
                "verbs": [
                    "argue",
                    "complain",
                    "worry",
                    "talk"
                ]
            },
            {
                "t": "There is no point in ______ it again.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "explain",
                    "discuss",
                    "change",
                    "try"
                ]
            },
            {
                "t": "There is no point in ______ over it.",
                "form": "ing",
                "level": "hard",
                "verbs": [
                    "argue",
                    "worry",
                    "panic"
                ]
            },
            {
                "t": "There is no point in ______ now.",
                "form": "ing",
                "level": "easy",
                "verbs": [
                    "wait",
                    "worry",
                    "argue",
                    "complain",
                    "panic"
                ]
            },
            {
                "t": "There is no point in ______ so early.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "arrive",
                    "start",
                    "book",
                    "call"
                ]
            },
            {
                "t": "Is there any point in ______ him about it?",
                "form": "ing",
                "level": "hard",
                "verbs": [
                    "ask",
                    "tell",
                    "call",
                    "contact"
                ]
            },
            {
                "t": "There is no point in ______ about the past.",
                "form": "ing",
                "level": "easy",
                "verbs": [
                    "argue",
                    "worry",
                    "complain",
                    "talk"
                ]
            },
            {
                "t": "There is no point in ______ the same thing twice.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "explain",
                    "discuss",
                    "check",
                    "review"
                ]
            },
            {
                "t": "There is no point in ______ the report again.",
                "form": "ing",
                "level": "hard",
                "verbs": [
                    "check",
                    "read",
                    "review",
                    "discuss"
                ]
            }
        ]
    },

    'b2-used-to': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ early now.",
                "form": "be_used_to",
                "level": "easy",
                "verbs": [
                    "work",
                    "start",
                    "travel",
                    "read",
                    "cook"
                ]
            },
            {
                "t": "SUBJ ______ long hours.",
                "form": "be_used_to",
                "level": "medium",
                "verbs": [
                    "work",
                    "travel",
                    "drive",
                    "teach"
                ]
            },
            {
                "t": "SUBJ ______ every day.",
                "form": "be_used_to",
                "level": "hard",
                "verbs": [
                    "work",
                    "study",
                    "read",
                    "write",
                    "cook",
                    "travel",
                    "rest",
                    "practise"
                ]
            }
        ]
    },

    'b2-capable-of': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ ______ it alone.",
                "form": "is_capable",
                "level": "easy",
                "verbs": [
                    "fix",
                    "finish",
                    "do",
                    "manage",
                    "complete"
                ]
            },
            {
                "t": "SUBJ ______ the whole project.",
                "form": "is_capable",
                "level": "medium",
                "verbs": [
                    "manage",
                    "complete",
                    "finish",
                    "do"
                ]
            },
            {
                "t": "SUBJ ______ this on time.",
                "form": "is_capable",
                "level": "hard",
                "verbs": [
                    "finish",
                    "complete",
                    "do",
                    "manage"
                ]
            },
            {
                "t": "SUBJ ______ difficult decisions.",
                "form": "is_capable",
                "level": "hard",
                "verbs": [
                    "take",
                    "make"
                ]
            },
            {
                "t": "SUBJ ______ the report by Friday.",
                "form": "is_capable",
                "level": "medium",
                "verbs": [
                    "finish",
                    "complete",
                    "check",
                    "write",
                    "send"
                ]
            }
        ]
    },

    'b2-what-matters': {
        "family": "slot",
        "options": [
            "is",
            "are",
            "be"
        ],
        "frames": [
            {
                "t": "What matters most ______ {n}.",
                "slot": "n",
                "level": "easy"
            },
            {
                "t": "What matters ______ {n2}.",
                "slot": "n2",
                "level": "medium"
            },
            {
                "t": "What matters most to me ______ {n3}.",
                "slot": "n3",
                "level": "hard"
            },
            {
                "t": "What really matters ______ {n4}.",
                "slot": "n4",
                "level": "medium"
            },
            {
                "t": "What matters most here ______ {n5}.",
                "slot": "n5",
                "level": "hard"
            },
            {
                "t": "What matters in the end ______ {n6}.",
                "slot": "n6",
                "level": "easy"
            }
        ],
        "slots": {
            "n": [
                [
                    "the quality of the work",
                    "is"
                ],
                [
                    "the people around you",
                    "is"
                ],
                [
                    "the final result",
                    "is"
                ],
                [
                    "how we treat clients",
                    "is"
                ],
                [
                    "the price",
                    "is"
                ],
                [
                    "the service",
                    "is"
                ],
                [
                    "the way we work",
                    "is"
                ]
            ],
            "n2": [
                [
                    "not the price but the service",
                    "is"
                ],
                [
                    "how fast we answer",
                    "is"
                ],
                [
                    "the details",
                    "is"
                ],
                [
                    "who does the work",
                    "is"
                ],
                [
                    "the people in the room",
                    "is"
                ],
                [
                    "the time we save",
                    "is"
                ],
                [
                    "the quality of the answer",
                    "is"
                ]
            ],
            "n3": [
                [
                    "honesty",
                    "is"
                ],
                [
                    "clear communication",
                    "is"
                ],
                [
                    "respect for the team",
                    "is"
                ],
                [
                    "the small things",
                    "is"
                ],
                [
                    "consistency",
                    "is"
                ],
                [
                    "patience",
                    "is"
                ],
                [
                    "the relationship",
                    "is"
                ]
            ],
            "n4": [
                [
                    "the people you work with",
                    "is"
                ],
                [
                    "the effort you put in",
                    "is"
                ],
                [
                    "the result",
                    "is"
                ],
                [
                    "how you behave under pressure",
                    "is"
                ],
                [
                    "how quickly you recover",
                    "is"
                ],
                [
                    "the plan",
                    "is"
                ],
                [
                    "what you learn from it",
                    "is"
                ]
            ],
            "n5": [
                [
                    "the safety of the team",
                    "is"
                ],
                [
                    "the quality of the delivery",
                    "is"
                ],
                [
                    "the feedback from clients",
                    "is"
                ],
                [
                    "the time we spend planning",
                    "is"
                ],
                [
                    "the quality of the teaching",
                    "is"
                ],
                [
                    "the way we handle mistakes",
                    "is"
                ],
                [
                    "the price we agree",
                    "is"
                ]
            ],
            "n6": [
                [
                    "the relationship with the client",
                    "is"
                ],
                [
                    "the work itself",
                    "is"
                ],
                [
                    "the way we listen",
                    "is"
                ],
                [
                    "the follow-up",
                    "is"
                ],
                [
                    "the first impression",
                    "is"
                ],
                [
                    "how we say goodbye",
                    "is"
                ],
                [
                    "the notes we take",
                    "is"
                ]
            ]
        }
    },

    'b2-rather': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ would rather ______ it now.",
                "form": "bare",
                "level": "easy",
                "verbs": [
                    "do",
                    "finish",
                    "check",
                    "review",
                    "book",
                    "send"
                ]
            },
            {
                "t": "SUBJ would rather ______ it than call.",
                "form": "bare",
                "level": "medium",
                "verbs": [
                    "write",
                    "send",
                    "check",
                    "read",
                    "do"
                ]
            },
            {
                "t": "SUBJ would rather ______ it tomorrow.",
                "form": "bare",
                "level": "hard",
                "verbs": [
                    "do",
                    "finish",
                    "discuss",
                    "review",
                    "start",
                    "change"
                ]
            },
            {
                "t": "SUBJ would rather ______ at home tonight.",
                "form": "bare",
                "level": "medium",
                "verbs": [
                    "rest",
                    "study",
                    "read",
                    "cook",
                    "work"
                ]
            }
        ],
        "subjectList": [
            {
                "text": "I",
                "third": false,
                "plural": false,
                "be": "am",
                "bePast": "was"
            },
            {
                "text": "You",
                "third": false,
                "plural": true,
                "be": "are",
                "bePast": "were"
            },
            {
                "text": "He",
                "third": true,
                "plural": false,
                "be": "is",
                "bePast": "was"
            },
            {
                "text": "She",
                "third": true,
                "plural": false,
                "be": "is",
                "bePast": "was"
            },
            {
                "text": "We",
                "third": false,
                "plural": true,
                "be": "are",
                "bePast": "were"
            },
            {
                "text": "They",
                "third": false,
                "plural": true,
                "be": "are",
                "bePast": "were"
            },
            {
                "text": "My brother",
                "third": true,
                "plural": false,
                "be": "is",
                "bePast": "was"
            },
            {
                "text": "My parents",
                "third": false,
                "plural": true,
                "be": "are",
                "bePast": "were"
            }
        ]
    },

    'b2-suggest': {
        "family": "verb",
        "frames": [
            {
                "t": "I suggest ______ it today.",
                "form": "ing",
                "level": "easy",
                "verbs": [
                    "do",
                    "finish",
                    "check",
                    "book",
                    "review",
                    "send"
                ]
            },
            {
                "t": "I suggest that we ______ it today.",
                "form": "bare",
                "level": "medium",
                "verbs": [
                    "do",
                    "finish",
                    "check",
                    "book",
                    "review",
                    "send"
                ]
            },
            {
                "t": "They suggest ______ it again.",
                "form": "ing",
                "level": "hard",
                "verbs": [
                    "try",
                    "check",
                    "review",
                    "discuss",
                    "change",
                    "read"
                ]
            },
            {
                "t": "We suggest ______ early.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "book",
                    "arrive",
                    "start",
                    "finish",
                    "check"
                ]
            },
            {
                "t": "I suggest that you ______ it first.",
                "form": "bare",
                "level": "hard",
                "verbs": [
                    "do",
                    "check",
                    "read",
                    "review",
                    "book",
                    "send"
                ]
            },
            {
                "t": "I suggest ______ the instructions carefully.",
                "form": "ing",
                "level": "easy",
                "verbs": [
                    "read",
                    "check",
                    "review"
                ]
            },
            {
                "t": "They suggest that we ______ the form online.",
                "form": "bare",
                "level": "medium",
                "verbs": [
                    "complete",
                    "check",
                    "read",
                    "send"
                ]
            },
            {
                "t": "I suggest ______ a table for eight.",
                "form": "ing",
                "level": "hard",
                "verbs": [
                    "book",
                    "order",
                    "check"
                ]
            },
            {
                "t": "We suggest that they ______ the early train.",
                "form": "bare",
                "level": "easy",
                "verbs": [
                    "book",
                    "take",
                    "check"
                ]
            },
            {
                "t": "I suggest ______ the whole thing again.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "check",
                    "review",
                    "discuss",
                    "read"
                ]
            },
            {
                "t": "I suggest that she ______ the doctor today.",
                "form": "bare",
                "level": "hard",
                "verbs": [
                    "call",
                    "see",
                    "visit",
                    "contact"
                ]
            },
            {
                "t": "They suggest ______ the report together.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "check",
                    "read",
                    "review",
                    "discuss"
                ]
            }
        ]
    },

    'b2-no-choice': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ had no choice but ______ it.",
                "form": "to_base",
                "level": "easy",
                "verbs": [
                    "do",
                    "accept",
                    "finish",
                    "take",
                    "book",
                    "check"
                ]
            },
            {
                "t": "SUBJ had no choice but ______ it.",
                "form": "to_base",
                "level": "medium",
                "verbs": [
                    "do",
                    "accept",
                    "finish",
                    "take",
                    "book",
                    "check"
                ]
            },
            {
                "t": "SUBJ have no choice but ______ it again.",
                "form": "to_base",
                "level": "hard",
                "verbs": [
                    "do",
                    "try",
                    "check",
                    "review"
                ]
            },
            {
                "t": "SUBJ had no choice but ______ the offer.",
                "form": "to_base",
                "level": "medium",
                "verbs": [
                    "accept",
                    "take",
                    "review",
                    "discuss"
                ]
            },
            {
                "t": "SUBJ had no choice but ______ the whole thing.",
                "form": "to_base",
                "level": "hard",
                "verbs": [
                    "review",
                    "check",
                    "discuss",
                    "accept"
                ]
            },
            {
                "t": "SUBJ had no choice but ______ early.",
                "form": "to_base",
                "level": "easy",
                "verbs": [
                    "start",
                    "finish",
                    "arrive",
                    "book"
                ]
            }
        ]
    },

    'b2-owing-to': {
        "family": "slot",
        "options": [
            "owing to",
            "owing",
            "due"
        ],
        "frames": [
            {
                "t": "The flight was cancelled ______ {a}.",
                "slot": "a",
                "level": "easy"
            },
            {
                "t": "The office closed early ______ {a}.",
                "slot": "a",
                "level": "medium"
            },
            {
                "t": "The match was stopped ______ {a}.",
                "slot": "a",
                "level": "hard"
            },
            {
                "t": "The trains were delayed ______ {a}.",
                "slot": "a",
                "level": "hard"
            },
            {
                "t": "The order was delayed ______ {b}.",
                "slot": "b",
                "level": "easy"
            },
            {
                "t": "The event moved online ______ {b}.",
                "slot": "b",
                "level": "medium"
            }
        ],
        "slots": {
            "a": [
                [
                    "bad weather",
                    "owing to"
                ],
                [
                    "the storm",
                    "owing to"
                ],
                [
                    "technical problems",
                    "owing to"
                ],
                [
                    "heavy rain",
                    "owing to"
                ],
                [
                    "staff shortages",
                    "owing to"
                ],
                [
                    "the strike",
                    "owing to"
                ],
                [
                    "the flooding",
                    "owing to"
                ],
                [
                    "an earlier accident",
                    "owing to"
                ]
            ],
            "b": [
                [
                    "a supplier problem",
                    "owing to"
                ],
                [
                    "the holiday period",
                    "owing to"
                ],
                [
                    "a customs check",
                    "owing to"
                ],
                [
                    "the roadworks",
                    "owing to"
                ],
                [
                    "the low turnout",
                    "owing to"
                ],
                [
                    "the bad forecast",
                    "owing to"
                ],
                [
                    "signal failures",
                    "owing to"
                ],
                [
                    "the heat",
                    "owing to"
                ]
            ]
        }
    },

    'b2-prefer': {
        "family": "verb",
        "frames": [
            {
                "t": "SUBJ would prefer ______ it online.",
                "form": "to_base",
                "level": "easy",
                "verbs": [
                    "do",
                    "book",
                    "buy",
                    "pay",
                    "order",
                    "check"
                ]
            },
            {
                "t": "SUBJ would prefer ______ it by Friday.",
                "form": "to_base",
                "level": "medium",
                "verbs": [
                    "do",
                    "finish",
                    "send",
                    "complete",
                    "review"
                ]
            },
            {
                "t": "SUBJ would prefer ______ it together.",
                "form": "to_base",
                "level": "hard",
                "verbs": [
                    "do",
                    "discuss",
                    "review",
                    "check"
                ]
            },
            {
                "t": "SUBJ would prefer ______ at home tonight.",
                "form": "to_base",
                "level": "medium",
                "verbs": [
                    "rest",
                    "study",
                    "read",
                    "cook",
                    "work"
                ]
            },
            {
                "t": "SUBJ would prefer ______ the early train.",
                "form": "to_base",
                "level": "hard",
                "verbs": [
                    "take",
                    "book",
                    "check"
                ]
            }
        ]
    },

    'b2-broad-range': {
        "family": "slot",
        "options": [
            "services",
            "service",
            "a service"
        ],
        "frames": [
            {
                "t": "We offer a broad range of ______.",
                "slot": "n",
                "level": "easy"
            },
            {
                "t": "The library has a wide range of ______.",
                "slot": "n2",
                "level": "medium"
            },
            {
                "t": "They sell a broad range of ______.",
                "slot": "n3",
                "level": "hard"
            },
            {
                "t": "The centre offers a wide range of ______.",
                "slot": "n4",
                "level": "medium"
            },
            {
                "t": "We handle a broad range of ______.",
                "slot": "n5",
                "level": "hard"
            },
            {
                "t": "They offer a wide range of ______.",
                "slot": "n6",
                "level": "easy"
            }
        ],
        "slots": {
            "n": [
                [
                    "services",
                    "services",
                    "easy",
                    [
                        "services",
                        "service",
                        "a service"
                    ]
                ],
                [
                    "products",
                    "products",
                    "easy",
                    [
                        "products",
                        "product",
                        "a product"
                    ]
                ],
                [
                    "packages",
                    "packages",
                    "easy",
                    [
                        "packages",
                        "package",
                        "a package"
                    ]
                ],
                [
                    "options",
                    "options",
                    "easy",
                    [
                        "options",
                        "option",
                        "an option"
                    ]
                ],
                [
                    "plans",
                    "plans",
                    "easy",
                    [
                        "plans",
                        "plan",
                        "a plan"
                    ]
                ],
                [
                    "courses",
                    "courses",
                    "easy",
                    [
                        "courses",
                        "course",
                        "a course"
                    ]
                ],
                [
                    "workshops",
                    "workshops",
                    "easy",
                    [
                        "workshops",
                        "workshop",
                        "a workshop"
                    ]
                ]
            ],
            "n2": [
                [
                    "books",
                    "books",
                    "medium",
                    [
                        "books",
                        "book",
                        "a book"
                    ]
                ],
                [
                    "topics",
                    "topics",
                    "medium",
                    [
                        "topics",
                        "topic",
                        "a topic"
                    ]
                ],
                [
                    "courses",
                    "courses",
                    "medium",
                    [
                        "courses",
                        "course",
                        "a course"
                    ]
                ],
                [
                    "magazines",
                    "magazines",
                    "medium",
                    [
                        "magazines",
                        "magazine",
                        "a magazine"
                    ]
                ],
                [
                    "journals",
                    "journals",
                    "medium",
                    [
                        "journals",
                        "journal",
                        "a journal"
                    ]
                ],
                [
                    "novels",
                    "novels",
                    "medium",
                    [
                        "novels",
                        "novel",
                        "a novel"
                    ]
                ],
                [
                    "guides",
                    "guides",
                    "medium",
                    [
                        "guides",
                        "guide",
                        "a guide"
                    ]
                ]
            ],
            "n3": [
                [
                    "products",
                    "products",
                    "hard",
                    [
                        "products",
                        "product",
                        "a product"
                    ]
                ],
                [
                    "services",
                    "services",
                    "hard",
                    [
                        "services",
                        "service",
                        "a service"
                    ]
                ],
                [
                    "gifts",
                    "gifts",
                    "hard",
                    [
                        "gifts",
                        "gift",
                        "a gift"
                    ]
                ],
                [
                    "accessories",
                    "accessories",
                    "hard",
                    [
                        "accessories",
                        "accessory",
                        "an accessory"
                    ]
                ],
                [
                    "gadgets",
                    "gadgets",
                    "hard",
                    [
                        "gadgets",
                        "gadget",
                        "a gadget"
                    ]
                ],
                [
                    "tools",
                    "tools",
                    "hard",
                    [
                        "tools",
                        "tool",
                        "a tool"
                    ]
                ],
                [
                    "supplies",
                    "supplies",
                    "hard",
                    [
                        "supplies",
                        "supply",
                        "a supply"
                    ]
                ]
            ],
            "n4": [
                [
                    "activities",
                    "activities",
                    "medium",
                    [
                        "activities",
                        "activity",
                        "an activity"
                    ]
                ],
                [
                    "workshops",
                    "workshops",
                    "medium",
                    [
                        "workshops",
                        "workshop",
                        "a workshop"
                    ]
                ],
                [
                    "classes",
                    "classes",
                    "medium",
                    [
                        "classes",
                        "class",
                        "a class"
                    ]
                ],
                [
                    "courses",
                    "courses",
                    "medium",
                    [
                        "courses",
                        "course",
                        "a course"
                    ]
                ],
                [
                    "programmes",
                    "programmes",
                    "medium",
                    [
                        "programmes",
                        "programme",
                        "a programme"
                    ]
                ],
                [
                    "events",
                    "events",
                    "medium",
                    [
                        "events",
                        "event",
                        "an event"
                    ]
                ],
                [
                    "sessions",
                    "sessions",
                    "medium",
                    [
                        "sessions",
                        "session",
                        "a session"
                    ]
                ]
            ],
            "n5": [
                [
                    "clients",
                    "clients",
                    "hard",
                    [
                        "clients",
                        "client",
                        "a client"
                    ]
                ],
                [
                    "projects",
                    "projects",
                    "hard",
                    [
                        "projects",
                        "project",
                        "a project"
                    ]
                ],
                [
                    "requests",
                    "requests",
                    "hard",
                    [
                        "requests",
                        "request",
                        "a request"
                    ]
                ],
                [
                    "cases",
                    "cases",
                    "hard",
                    [
                        "cases",
                        "case",
                        "a case"
                    ]
                ],
                [
                    "orders",
                    "orders",
                    "hard",
                    [
                        "orders",
                        "order",
                        "an order"
                    ]
                ],
                [
                    "enquiries",
                    "enquiries",
                    "hard",
                    [
                        "enquiries",
                        "enquiry",
                        "an enquiry"
                    ]
                ],
                [
                    "contracts",
                    "contracts",
                    "hard",
                    [
                        "contracts",
                        "contract",
                        "a contract"
                    ]
                ]
            ],
            "n6": [
                [
                    "packages",
                    "packages",
                    "easy",
                    [
                        "packages",
                        "package",
                        "a package"
                    ]
                ],
                [
                    "options",
                    "options",
                    "easy",
                    [
                        "options",
                        "option",
                        "an option"
                    ]
                ],
                [
                    "plans",
                    "plans",
                    "easy",
                    [
                        "plans",
                        "plan",
                        "a plan"
                    ]
                ],
                [
                    "deals",
                    "deals",
                    "easy",
                    [
                        "deals",
                        "deal",
                        "a deal"
                    ]
                ],
                [
                    "extras",
                    "extras",
                    "easy",
                    [
                        "extras",
                        "extra",
                        "an extra"
                    ]
                ],
                [
                    "upgrades",
                    "upgrades",
                    "easy",
                    [
                        "upgrades",
                        "upgrade",
                        "an upgrade"
                    ]
                ],
                [
                    "add-ons",
                    "add-ons",
                    "easy",
                    [
                        "add-ons",
                        "add-on",
                        "an add-on"
                    ]
                ]
            ]
        }
    },

    'b2-turned-out': {
        "family": "verb",
        "frames": [
            {
                "t": "It turned out that SUBJ ______ it.",
                "form": "past_perfect",
                "level": "easy",
                "verbs": [
                    "write",
                    "send",
                    "read",
                    "check",
                    "do"
                ]
            },
            {
                "t": "It turned out that SUBJ ______ it before I called.",
                "form": "past_perfect",
                "level": "medium",
                "verbs": [
                    "write",
                    "send",
                    "read",
                    "check",
                    "do"
                ]
            },
            {
                "t": "It turned out that SUBJ ______ it already.",
                "form": "past_perfect",
                "level": "hard",
                "verbs": [
                    "write",
                    "send",
                    "read",
                    "check",
                    "do"
                ]
            },
            {
                "t": "It turned out that SUBJ ______ the report.",
                "form": "past_perfect",
                "level": "medium",
                "verbs": [
                    "write",
                    "send",
                    "finish",
                    "read",
                    "check"
                ]
            },
            {
                "t": "It turned out that SUBJ ______ early.",
                "form": "past_perfect",
                "level": "easy",
                "verbs": [
                    "arrive",
                    "start",
                    "finish",
                    "book"
                ]
            }
        ]
    },

    'b2-recommend': {
        "family": "verb",
        "frames": [
            {
                "t": "I recommend ______ it first.",
                "form": "ing",
                "level": "easy",
                "verbs": [
                    "do",
                    "check",
                    "read",
                    "book",
                    "review",
                    "send"
                ]
            },
            {
                "t": "I recommend that you ______ it first.",
                "form": "bare",
                "level": "medium",
                "verbs": [
                    "do",
                    "check",
                    "read",
                    "book",
                    "review",
                    "send"
                ]
            },
            {
                "t": "They recommend ______ early.",
                "form": "ing",
                "level": "hard",
                "verbs": [
                    "book",
                    "arrive",
                    "start",
                    "finish"
                ]
            },
            {
                "t": "We recommend ______ the form online.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "check",
                    "read",
                    "send",
                    "complete"
                ]
            },
            {
                "t": "They recommend that we ______ it online.",
                "form": "bare",
                "level": "hard",
                "verbs": [
                    "do",
                    "check",
                    "read",
                    "book",
                    "review",
                    "send"
                ]
            },
            {
                "t": "I recommend ______ the instructions.",
                "form": "ing",
                "level": "easy",
                "verbs": [
                    "read",
                    "check",
                    "review"
                ]
            },
            {
                "t": "We recommend that you ______ early.",
                "form": "bare",
                "level": "medium",
                "verbs": [
                    "book",
                    "arrive",
                    "start",
                    "finish"
                ]
            },
            {
                "t": "I recommend ______ a table in advance.",
                "form": "ing",
                "level": "hard",
                "verbs": [
                    "book",
                    "order",
                    "check"
                ]
            },
            {
                "t": "We recommend that they ______ the early train.",
                "form": "bare",
                "level": "easy",
                "verbs": [
                    "book",
                    "take",
                    "check"
                ]
            },
            {
                "t": "I recommend ______ the whole thing again.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "check",
                    "review",
                    "discuss",
                    "read"
                ]
            },
            {
                "t": "I recommend that she ______ the doctor today.",
                "form": "bare",
                "level": "hard",
                "verbs": [
                    "call",
                    "see",
                    "visit",
                    "contact"
                ]
            },
            {
                "t": "They recommend ______ the report together.",
                "form": "ing",
                "level": "medium",
                "verbs": [
                    "check",
                    "read",
                    "review",
                    "discuss"
                ]
            }
        ]
    },
};
