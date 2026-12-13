(function () {
    'use strict';

    function specTable() { return window.DL_SPECS || {}; }
    var DIFFS = ['easy', 'medium', 'hard'];

    function shuffle(list) {
        var copy = list.slice();
        for (var i = copy.length - 1; i > 0; i -= 1) {
            var j = Math.floor(Math.random() * (i + 1));
            var swap = copy[i];
            copy[i] = copy[j];
            copy[j] = swap;
        }
        return copy;
    }
    function unique(items) {
        var seen = {};
        return items.filter(function (item) {
            var key = item.sentence + '|' + item.answer;
            if (seen[key]) return false;
            seen[key] = true;
            return true;
        });
    }
    function withOptions(answer, pool) {
        var others = shuffle(pool.filter(function (option) { return option !== answer; })).slice(0, 2);
        return shuffle([answer].concat(others));
    }

    var FAMILIES = {};

    /* --- verb to be: subject table x complement table --- */
    FAMILIES.be = function (spec) {
        var out = [];
        spec.subjects.forEach(function (row) {
            spec.complements.forEach(function (item) {
                if (item[1] !== 'both' && item[1] !== row[2]) return;
                out.push({
                    sentence: row[0] + ' ______ ' + item[0] + '.',
                    options: withOptions(row[1], ['am', 'is', 'are']),
                    answer: row[1],
                    level: item[2] || 'easy'
                });
            });
        });
        return out;
    };

    /* --- tenses, aspect, voice: subjects x verbs x frames --- */
    var SUBJECTS = [
        { text: 'I', third: false, plural: false, be: 'am', bePast: 'was' },
        { text: 'You', third: false, plural: true, be: 'are', bePast: 'were' },
        { text: 'He', third: true, plural: false, be: 'is', bePast: 'was' },
        { text: 'She', third: true, plural: false, be: 'is', bePast: 'was' },
        { text: 'We', third: false, plural: true, be: 'are', bePast: 'were' },
        { text: 'They', third: false, plural: true, be: 'are', bePast: 'were' },
        { text: 'My brother', third: true, plural: false, be: 'is', bePast: 'was' },
        { text: 'My parents', third: false, plural: true, be: 'are', bePast: 'were' },
        { text: 'The students', third: false, plural: true, be: 'are', bePast: 'were' },
        { text: 'The teacher', third: true, plural: false, be: 'is', bePast: 'was' },
        { text: 'My brother', third: true, plural: false, be: 'is', bePast: 'was' }
    ];

    var VERBS = [
        ['work', 'works', 'worked', 'worked', 'working'],
        ['study', 'studies', 'studied', 'studied', 'studying'],
        ['travel', 'travels', 'travelled', 'travelled', 'travelling'],
        ['read', 'reads', 'read', 'read', 'reading'],
        ['write', 'writes', 'wrote', 'written', 'writing'],
        ['cook', 'cooks', 'cooked', 'cooked', 'cooking'],
        ['rest', 'rests', 'rested', 'rested', 'resting'],
        ['practise', 'practises', 'practised', 'practised', 'practising'],
        ['play', 'plays', 'played', 'played', 'playing'],
        ['live', 'lives', 'lived', 'lived', 'living'],
        ['meet', 'meets', 'met', 'met', 'meeting'],
        ['go', 'goes', 'went', 'gone', 'going'],
        ['come', 'comes', 'came', 'come', 'coming'],
        ['see', 'sees', 'saw', 'seen', 'seeing'],
        ['eat', 'eats', 'ate', 'eaten', 'eating'],
        ['take', 'takes', 'took', 'taken', 'taking'],
        ['make', 'makes', 'made', 'made', 'making'],
        ['buy', 'buys', 'bought', 'bought', 'buying'],
        ['do', 'does', 'did', 'done', 'doing'],
        ['send', 'sends', 'sent', 'sent', 'sending'],
        ['speak', 'speaks', 'spoke', 'spoken', 'speaking'],
        ['think', 'thinks', 'thought', 'thought', 'thinking'],
        ['tell', 'tells', 'told', 'told', 'telling'],
        ['give', 'gives', 'gave', 'given', 'giving'],
        ['find', 'finds', 'found', 'found', 'finding'],
        ['teach', 'teaches', 'taught', 'taught', 'teaching'],
        ['help', 'helps', 'helped', 'helped', 'helping'],
        ['clean', 'cleans', 'cleaned', 'cleaned', 'cleaning'],
        ['call', 'calls', 'called', 'called', 'calling'],
        ['visit', 'visits', 'visited', 'visited', 'visiting'],
        ['start', 'starts', 'started', 'started', 'starting'],
        ['open', 'opens', 'opened', 'opened', 'opening'],
        ['ask', 'asks', 'asked', 'asked', 'asking'],
        ['answer', 'answers', 'answered', 'answered', 'answering'],
        ['finish', 'finishes', 'finished', 'finished', 'finishing'],
        ['watch', 'watches', 'watched', 'watched', 'watching'],
        ['wait', 'waits', 'waited', 'waited', 'waiting'],
        ['explain', 'explains', 'explained', 'explained', 'explaining'],
        ['discuss', 'discusses', 'discussed', 'discussed', 'discussing'],
        ['change', 'changes', 'changed', 'changed', 'changing'],
        ['try', 'tries', 'tried', 'tried', 'trying'],
        ['push', 'pushes', 'pushed', 'pushed', 'pushing'],
        ['worry', 'worries', 'worried', 'worried', 'worrying'],
        ['complain', 'complains', 'complained', 'complained', 'complaining'],
        ['argue', 'argues', 'argued', 'argued', 'arguing'],
        ['talk', 'talks', 'talked', 'talked', 'talking'],
        ['book', 'books', 'booked', 'booked', 'booking'],
        ['order', 'orders', 'ordered', 'ordered', 'ordering'],
        ['pay', 'pays', 'paid', 'paid', 'paying'],
        ['review', 'reviews', 'reviewed', 'reviewed', 'reviewing'],
        ['arrive', 'arrives', 'arrived', 'arrived', 'arriving'],
        ['exercise', 'exercises', 'exercised', 'exercised', 'exercising'],
        ['contact', 'contacts', 'contacted', 'contacted', 'contacting'],
        ['manage', 'manages', 'managed', 'managed', 'managing'],
        ['complete', 'completes', 'completed', 'completed', 'completing'],
        ['accept', 'accepts', 'accepted', 'accepted', 'accepting']
    ].map(function (row) {
        return { base: row[0], third: row[1], past: row[2], pp: row[3], ing: row[4] };
    });

    var ACTIVITY = [
        ['swim', 'swims', 'swam', 'swum', 'swimming'],
        ['drive', 'drives', 'drove', 'driven', 'driving'],
        ['cook', 'cooks', 'cooked', 'cooked', 'cooking'],
        ['speak', 'speaks', 'spoke', 'spoken', 'speaking'],
        ['play', 'plays', 'played', 'played', 'playing'],
        ['run', 'runs', 'ran', 'run', 'running'],
        ['sing', 'sings', 'sang', 'sung', 'singing'],
        ['dance', 'dances', 'danced', 'danced', 'dancing'],
        ['read', 'reads', 'read', 'read', 'reading'],
        ['write', 'writes', 'wrote', 'written', 'writing'],
        ['fix', 'fixes', 'fixed', 'fixed', 'fixing'],
        ['teach', 'teaches', 'taught', 'taught', 'teaching']
    ].map(function (row) {
        return { base: row[0], third: row[1], past: row[2], pp: row[3], ing: row[4] };
    });

    var VERB_INDEX = {};
    VERBS.concat(ACTIVITY).forEach(function (verb) { VERB_INDEX[verb.base] = verb; });

    function verbsForFrame(spec, frame) {
        if (frame.verbs) {
            var picked = frame.verbs.map(function (base) { return VERB_INDEX[base]; }).filter(Boolean);
            if (picked.length) return picked;
        }
        if (spec.verbs) return spec.verbs;
        if (spec.verbSet === 'activity') return ACTIVITY;
        return VERBS;
    }

    function formsFor(form, subject, verb) {
        var has = subject.plural || !subject.third ? 'have' : 'has';
        switch (form) {
            case 'base': return { answer: verb.base, pool: [verb.base, verb.third, verb.past] };
            case 'third': return { answer: verb.third, pool: [verb.third, verb.base, verb.ing] };
            case 'past': return { answer: verb.past, pool: [verb.past, verb.base, verb.third] };
            case 'pp': return { answer: verb.pp, pool: [verb.pp, verb.past, verb.base] };
            case 'ing': return { answer: verb.ing, pool: [verb.ing, verb.base, verb.third] };
            case 'perfect': return { answer: has + ' ' + verb.pp, pool: [has + ' ' + verb.pp, verb.past, verb.base] };
            case 'past_perfect': return { answer: 'had ' + verb.pp, pool: ['had ' + verb.pp, verb.past, verb.base] };
            case 'continuous': return { answer: subject.be + ' ' + verb.ing, pool: [subject.be + ' ' + verb.ing, verb.third, verb.base] };
            case 'past_continuous': return { answer: subject.bePast + ' ' + verb.ing, pool: [subject.bePast + ' ' + verb.ing, verb.past, verb.base] };
            case 'perfect_continuous': return { answer: has + ' been ' + verb.ing, pool: [has + ' been ' + verb.ing, has + ' ' + verb.pp, verb.past] };
            case 'passive_present': return { answer: subject.be + ' ' + verb.pp, pool: [subject.be + ' ' + verb.pp, verb.past, subject.be + ' ' + verb.ing] };
            case 'passive_past': return { answer: subject.bePast + ' ' + verb.pp, pool: [subject.bePast + ' ' + verb.pp, verb.past, subject.bePast + ' ' + verb.ing] };
            case 'will': return { answer: 'will ' + verb.base, pool: ['will ' + verb.base, verb.third, verb.past] };
            case 'going_to': return { answer: subject.be + ' going to ' + verb.base, pool: [subject.be + ' going to ' + verb.base, 'will ' + verb.base, verb.third] };
            case 'modal': return { answer: verb.base, pool: [verb.base, verb.third, verb.past] };
            case 'bare': return { answer: verb.base, pool: [verb.base, 'to ' + verb.base, verb.ing] };
            case 'used_to': return { answer: 'used to ' + verb.base, pool: ['used to ' + verb.base, 'use to ' + verb.base, 'am used to ' + verb.ing] };
            case 'be_used_to': return { answer: subject.be + ' used to ' + verb.ing, pool: [subject.be + ' used to ' + verb.ing, 'used to ' + verb.base, subject.be + ' used to ' + verb.base] };
            case 'is_capable': return { answer: subject.be + ' capable of ' + verb.ing, pool: [subject.be + ' capable of ' + verb.ing, subject.be + ' capable to ' + verb.base, subject.be + ' capable ' + verb.base] };
            case 'capable': return { answer: 'capable of ' + verb.ing, pool: ['capable of ' + verb.ing, 'capable to ' + verb.base, 'capable ' + verb.base] };
            case 'to_base': return { answer: 'to ' + verb.base, pool: ['to ' + verb.base, verb.base, 'to ' + verb.ing] };
            case 'future_continuous': return { answer: 'will be ' + verb.ing, pool: ['will be ' + verb.ing, 'will ' + verb.base, 'be ' + verb.ing] };
            case 'future_perfect': return { answer: 'will have ' + verb.pp, pool: ['will have ' + verb.pp, 'will ' + verb.pp, 'have ' + verb.pp] };
            case 'should': return { answer: 'should ' + verb.base, pool: ['should ' + verb.base, 'should to ' + verb.base, verb.base] };
            case 'shouldnt': return { answer: "shouldn't " + verb.base, pool: ["shouldn't " + verb.base, "don't " + verb.base, 'should ' + verb.base] };
            case 'have_to': return { answer: has + ' to ' + verb.base, pool: [has + ' to ' + verb.base, 'has to ' + verb.base, 'must to ' + verb.base] };
            case 'must': return { answer: 'must ' + verb.base, pool: ['must ' + verb.base, 'must to ' + verb.base, verb.base] };
            case 'have_got': return { answer: has + ' got', pool: [has + ' got', 'have got', has] };
            case 'can': return { answer: 'can ' + verb.base, pool: ['can ' + verb.base, 'cans ' + verb.base, verb.base] };
            case 'cant': return { answer: "can't " + verb.base, pool: ["can't " + verb.base, "doesn't " + verb.base, verb.base] };
            default: return { answer: verb.base, pool: [verb.base, verb.third] };
        }
    }

    FAMILIES.verb = function (spec) {
        var out = [];
        var subjects = spec.subjects === false ? [{ text: '', third: false, plural: true, be: 'are', bePast: 'were' }] : (spec.subjectList || SUBJECTS);
        spec.frames.forEach(function (frame) {
            var filtered = subjects.filter(function (subject) {
                if (frame.filter === 'third') return subject.third;
                if (frame.filter === 'plural') return !subject.third;
                return true;
            });
            var pool = verbsForFrame(spec, frame);
            var count = frame.count || spec.verbCount || pool.length;
            for (var i = 0; i < count; i += 1) {
                var verb = pool[i % pool.length];
                var picks = filtered.length <= 3
                    ? filtered
                    : [filtered[i % filtered.length], filtered[(i * 3 + 2) % filtered.length], filtered[(i * 5 + 4) % filtered.length]];
                picks.forEach(function (subject) {
                    var forms = formsFor(frame.form, subject, verb);
                    var template = frame.t;
                    var showVerb = template.indexOf('{v}') === -1;
                    template = template.replace('______ {v}', '______');
                    if (showVerb && frame.form !== 'can' && frame.form !== 'cant' && frame.form !== 'have_got' && frame.form !== 'modal') {
                        template = template.replace(/\.$/, '. ({v})');
                    }
                    var subjectText = subject.text;
                    var at = template.indexOf('SUBJ');
                    var before = at > 0 ? template.charAt(at - 1) : '';
                    if (at > 0 && before !== '!' && before !== '.' && subjectText !== 'I') {
                        subjectText = subjectText.charAt(0).toLowerCase() + subjectText.slice(1);
                    }
                    var sentence = template
                        .replace('SUBJ', subjectText)
                        .replace('{v}', verb.base);
                    var choices = forms.pool.slice();
                    [verb.base, verb.third, verb.ing, verb.past].forEach(function (form) {
                        if (choices.length < 3 && form !== forms.answer && choices.indexOf(form) === -1) choices.push(form);
                    });
                    out.push({
                        sentence: sentence,
                        options: withOptions(forms.answer, choices),
                        answer: forms.answer,
                        level: frame.level || 'medium'
                    });
                });
            }
        });
        return out;
    };

    /* --- slot tables: articles, prepositions, pronouns, chunks --- */
    FAMILIES.compare = function (spec) {
        var out = [];
        spec.frames.forEach(function (frame) {
            spec.adjectives.forEach(function (row) {
                var base = row[0];
                var comparative = row[1];
                var superlative = row[2];
                var level = row[3] || frame.level || 'medium';
                var answer = frame.form === 'superlative' ? superlative : comparative;
                var pool = [comparative, superlative, 'more ' + base, base + 'er', 'the ' + comparative];
                out.push({
                    sentence: frame.t.replace('{a}', base),
                    options: withOptions(answer, pool),
                    answer: answer,
                    level: level
                });
            });
        });
        return out;
    };

    FAMILIES.slot = function (spec) {
        var out = [];
        spec.frames.forEach(function (frame) {
            (spec.slots[frame.slot] || []).forEach(function (row) {
                var value = row[0];
                var answer = row[1];
                var level = row[2] || frame.level || 'medium';
                out.push({
                    sentence: frame.t.replace('{' + frame.slot + '}', value),
                    options: withOptions(answer, row[3] || frame.options || spec.options),
                    answer: answer,
                    level: level
                });
            });
        });
        return out;
    };

    function specFor(rule) {
        return specTable()[rule.id] || null;
    }

    function pool(rule, difficulty) {
        var spec = specFor(rule);
        var items = [];
        if (spec && FAMILIES[spec.family]) items = items.concat(FAMILIES[spec.family](spec));
        items = items.concat((rule.quiz || []).map(function (item) {
            return { sentence: item.sentence, options: item.options, answer: item.answer, level: item.level || 'medium' };
        }));
        items = unique(items);
        if (difficulty && difficulty !== 'mixed') {
            var filtered = items.filter(function (item) { return item.level === difficulty; });
            if (filtered.length) items = filtered;
        }
        return items;
    }

    function distribute(rules, total) {
        if (!rules.length) return [];
        var base = Math.floor(total / rules.length);
        var extra = total % rules.length;
        return rules.map(function (rule, index) {
            return { rule: rule, want: base + (index < extra ? 1 : 0) };
        });
    }

    function quizFor(rules, total, difficulty) {
        var plan = distribute(rules, total);
        var out = [];
        plan.forEach(function (entry) {
            shuffle(pool(entry.rule, difficulty)).slice(0, entry.want).forEach(function (item) {
                out.push({ sentence: item.sentence, options: item.options, answer: item.answer, level: item.level, rule: entry.rule });
            });
        });
        return shuffle(out);
    }

    function pairsFor(rules, total, difficulty) {
        return quizFor(rules, total, difficulty).map(function (item) {
            return { sentence: item.sentence, answer: item.answer, rule: item.rule };
        });
    }

    function errorsFor(rules, total, difficulty) {
        return quizFor(rules, total, difficulty).map(function (item) {
            var wrong = item.options.filter(function (option) { return option !== item.answer; })[0];
            return {
                text: item.sentence.replace('______', wrong),
                wrong: wrong,
                correct: item.answer,
                options: item.options,
                rule: item.rule
            };
        });
    }

    window.DL_GEN = {
        DIFFS: DIFFS,
        families: FAMILIES,
        specFor: specFor,
        pool: pool,
        quizFor: quizFor,
        pairsFor: pairsFor,
        errorsFor: errorsFor,
        distribute: distribute,
        shuffle: shuffle
    };
})();
