// How to compile and run each supported language.
// Each run gets its own empty folder; the student's code is saved there as `file`.
// `compile` (optional) and `run` are argument lists, run from inside that folder.

const languages = {
    python: {
        name: 'Python 3',
        file: 'main.py',
        run: ['python3', '-I', '-B', 'main.py'],
        // Python and C/C++ respect an address-space limit, so memory is capped with `ulimit -v`.
        limitAddressSpace: true,
    },
    javascript: {
        name: 'JavaScript (Node.js)',
        file: 'main.js',
        // The heap limit keeps memory in check; Node reserves too much address space for `ulimit -v`.
        run: ['node', '--max-old-space-size=256', '--stack-size=8192', 'main.js'],
        limitAddressSpace: false,
    },
    java: {
        name: 'Java 17',
        file: 'Main.java',
        compile: ['javac', '-J-Xmx256m', '-J-XX:+UseSerialGC', '-J-XX:-UsePerfData', '-encoding', 'UTF-8', 'Main.java'],
        // The JVM reserves too much address space for `ulimit -v`, so -Xmx sets the heap limit.
        run: ['java', '-Xmx256m', '-Xss64m', '-XX:+UseSerialGC', '-XX:-UsePerfData', '-XX:ActiveProcessorCount=1', 'Main'],
        limitAddressSpace: false,
    },
    c: {
        name: 'C (GCC, C17)',
        file: 'main.c',
        compile: ['gcc', '-O2', '-std=c17', '-pipe', 'main.c', '-o', 'main', '-lm'],
        run: ['./main'],
        limitAddressSpace: true,
    },
    cpp: {
        name: 'C++ (G++, C++17)',
        file: 'main.cpp',
        compile: ['g++', '-O2', '-std=c++17', '-pipe', 'main.cpp', '-o', 'main'],
        run: ['./main'],
        limitAddressSpace: true,
    },
};

module.exports = languages;
