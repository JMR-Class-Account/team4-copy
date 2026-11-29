-- Practice problems for each language section, with their tests. Safe to run again.
-- Generated from a script; to change a problem, edit it here and keep the tests' answers correct.
-- Needs migrations 003_grading.sql and 004_problem_languages.sql.

-- python: Hello, World!
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('python-hello-world', E'Hello, World!',
$md$Every programmer's first program. Print exactly `Hello, World!`.

### Input

There is no input.

### Output

One line: `Hello, World!`

Tip: in Python, `print("text")` prints a line.$md$,
'easy', 'python',
$code$# Print Hello, World!
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'', E'Hello, World!\n', TRUE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'python-hello-world'
ON CONFLICT (problem_id, position) DO NOTHING;

-- python: Even or Odd
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('python-even-or-odd', E'Even or Odd',
$md$Read a whole number and say whether it is even or odd.

### Input

One integer `n` (-1,000,000,000 ≤ n ≤ 1,000,000,000).

### Output

`even` if `n` is even, otherwise `odd`.

### Example

Input:

```
4
```

Output:

```
even
```

Tip: `n % 2` gives the remainder after dividing by 2.$md$,
'easy', 'python',
$code$n = int(input())

# Print "even" or "odd"
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'4\n', E'even\n', TRUE),
    (2, E'7\n', E'odd\n', TRUE),
    (3, E'0\n', E'even\n', FALSE),
    (4, E'-3\n', E'odd\n', FALSE),
    (5, E'1000000000\n', E'even\n', FALSE),
    (6, E'-999999999\n', E'odd\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'python-even-or-odd'
ON CONFLICT (problem_id, position) DO NOTHING;

-- python: Count the Vowels
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('python-count-vowels', E'Count the Vowels',
$md$Count how many vowels (`a`, `e`, `i`, `o`, `u`, upper or lower case) are in a line of text.

### Input

One line of text, at most 1,000 characters.

### Output

The number of vowels.

### Example

Input:

```
Hello World
```

Output:

```
3
```

Tip: `for ch in text.lower():` loops over each letter.$md$,
'easy', 'python',
$code$text = input()

# Print how many vowels are in text
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'Hello World\n', E'3\n', TRUE),
    (2, E'PYTHON is fun\n', E'3\n', TRUE),
    (3, E'rhythm\n', E'0\n', FALSE),
    (4, E'AEIOU aeiou\n', E'10\n', FALSE),
    (5, E'Programming in Python, step by step!\n', E'7\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'python-count-vowels'
ON CONFLICT (problem_id, position) DO NOTHING;

-- javascript: Reverse a String
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('javascript-reverse-string', E'Reverse a String',
$md$Print a line of text backwards.

### Input

One line of text, at most 1,000 characters.

### Output

The same text, reversed.

### Example

Input:

```
hello
```

Output:

```
olleh
```

Tip: the input ends with a newline, so use `lines[0]` (the starter code splits the input into lines for you).$md$,
'easy', 'javascript',
$code$const input = require('fs').readFileSync(0, 'utf8');
const lines = input.split('\n');

// Your code here
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'hello\n', E'olleh\n', TRUE),
    (2, E'Team 4\n', E'4 maeT\n', TRUE),
    (3, E'a\n', E'a\n', FALSE),
    (4, E'racecar\n', E'racecar\n', FALSE),
    (5, E'JavaScript is fun!\n', E'!nuf si tpircSavaJ\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'javascript-reverse-string'
ON CONFLICT (problem_id, position) DO NOTHING;

-- javascript: Largest of Three
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('javascript-largest-of-three', E'Largest of Three',
$md$Read three whole numbers and print the largest one.

### Input

One line with three integers separated by spaces (each between -1,000,000 and 1,000,000).

### Output

The largest of the three numbers.

### Example

Input:

```
3 9 4
```

Output:

```
9
```

Tip: `lines[0].split(' ').map(Number)` turns the line into an array of numbers.$md$,
'easy', 'javascript',
$code$const input = require('fs').readFileSync(0, 'utf8');
const lines = input.split('\n');

// Your code here
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'3 9 4\n', E'9\n', TRUE),
    (2, E'-1 -5 -2\n', E'-1\n', TRUE),
    (3, E'7 7 7\n', E'7\n', FALSE),
    (4, E'100 -100 0\n', E'100\n', FALSE),
    (5, E'-1000000 999999 999998\n', E'999999\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'javascript-largest-of-three'
ON CONFLICT (problem_id, position) DO NOTHING;

-- javascript: FizzBuzz
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('javascript-fizzbuzz', E'FizzBuzz',
$md$Print the numbers from 1 to `n`, one per line, but:

- print `Fizz` instead of numbers divisible by 3,
- print `Buzz` instead of numbers divisible by 5,
- print `FizzBuzz` instead of numbers divisible by both.

### Input

One integer `n` (1 ≤ n ≤ 100).

### Output

`n` lines, as described above.

### Example

Input:

```
5
```

Output:

```
1
2
Fizz
4
Buzz
```$md$,
'easy', 'javascript',
$code$const input = require('fs').readFileSync(0, 'utf8');
const lines = input.split('\n');

// Your code here
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'5\n', E'1\n2\nFizz\n4\nBuzz\n', TRUE),
    (2, E'15\n', E'1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n', TRUE),
    (3, E'1\n', E'1\n', FALSE),
    (4, E'3\n', E'1\n2\nFizz\n', FALSE),
    (5, E'30\n', E'1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n16\n17\nFizz\n19\nBuzz\nFizz\n22\n23\nFizz\nBuzz\n26\nFizz\n28\n29\nFizzBuzz\n', FALSE),
    (6, E'100\n', E'1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n16\n17\nFizz\n19\nBuzz\nFizz\n22\n23\nFizz\nBuzz\n26\nFizz\n28\n29\nFizzBuzz\n31\n32\nFizz\n34\nBuzz\nFizz\n37\n38\nFizz\nBuzz\n41\nFizz\n43\n44\nFizzBuzz\n46\n47\nFizz\n49\nBuzz\nFizz\n52\n53\nFizz\nBuzz\n56\nFizz\n58\n59\nFizzBuzz\n61\n62\nFizz\n64\nBuzz\nFizz\n67\n68\nFizz\nBuzz\n71\nFizz\n73\n74\nFizzBuzz\n76\n77\nFizz\n79\nBuzz\nFizz\n82\n83\nFizz\nBuzz\n86\nFizz\n88\n89\nFizzBuzz\n91\n92\nFizz\n94\nBuzz\nFizz\n97\n98\nFizz\nBuzz\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'javascript-fizzbuzz'
ON CONFLICT (problem_id, position) DO NOTHING;

-- java: Sum of a List
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('java-sum-of-list', E'Sum of a List',
$md$Add up a list of whole numbers.

### Input

The first line has `n` (1 ≤ n ≤ 1,000), how many numbers there are. The second line has the `n` numbers, separated by spaces (each between -1,000,000,000 and 1,000,000,000).

### Output

The sum of the numbers.

### Example

Input:

```
3
1 2 3
```

Output:

```
6
```

Watch out: the sum can be too big for an `int`. Use `long`.$md$,
'easy', 'java',
$code$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        // Your code here
    }
}
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'3\n1 2 3\n', E'6\n', TRUE),
    (2, E'4\n10 -4 7 0\n', E'13\n', TRUE),
    (3, E'1\n42\n', E'42\n', FALSE),
    (4, E'3\n-5 -5 -5\n', E'-15\n', FALSE),
    (5, E'4\n1000000000 1000000000 1000000000 1000000000\n', E'4000000000\n', FALSE),
    (6, E'1000\n0 -999983 1999966 -2999949 3999932 -4999915 5999898 -6999881 7999864 -8999847 9999830 -10999813 11999796 -12999779 13999762 -14999745 15999728 -16999711 17999694 -18999677 19999660 -20999643 21999626 -22999609 23999592 -24999575 25999558 -26999541 27999524 -28999507 29999490 -30999473 31999456 -32999439 33999422 -34999405 35999388 -36999371 37999354 -38999337 39999320 -40999303 41999286 -42999269 43999252 -44999235 45999218 -46999201 47999184 -48999167 49999150 -50999133 51999116 -52999099 53999082 -54999065 55999048 -56999031 57999014 -58998997 59998980 -60998963 61998946 -62998929 63998912 -64998895 65998878 -66998861 67998844 -68998827 69998810 -70998793 71998776 -72998759 73998742 -74998725 75998708 -76998691 77998674 -78998657 79998640 -80998623 81998606 -82998589 83998572 -84998555 85998538 -86998521 87998504 -88998487 89998470 -90998453 91998436 -92998419 93998402 -94998385 95998368 -96998351 97998334 -98998317 99998300 -100998283 101998266 -102998249 103998232 -104998215 105998198 -106998181 107998164 -108998147 109998130 -110998113 111998096 -112998079 113998062 -114998045 115998028 -116998011 117997994 -118997977 119997960 -120997943 121997926 -122997909 123997892 -124997875 125997858 -126997841 127997824 -128997807 129997790 -130997773 131997756 -132997739 133997722 -134997705 135997688 -136997671 137997654 -138997637 139997620 -140997603 141997586 -142997569 143997552 -144997535 145997518 -146997501 147997484 -148997467 149997450 -150997433 151997416 -152997399 153997382 -154997365 155997348 -156997331 157997314 -158997297 159997280 -160997263 161997246 -162997229 163997212 -164997195 165997178 -166997161 167997144 -168997127 169997110 -170997093 171997076 -172997059 173997042 -174997025 175997008 -176996991 177996974 -178996957 179996940 -180996923 181996906 -182996889 183996872 -184996855 185996838 -186996821 187996804 -188996787 189996770 -190996753 191996736 -192996719 193996702 -194996685 195996668 -196996651 197996634 -198996617 199996600 -200996583 201996566 -202996549 203996532 -204996515 205996498 -206996481 207996464 -208996447 209996430 -210996413 211996396 -212996379 213996362 -214996345 215996328 -216996311 217996294 -218996277 219996260 -220996243 221996226 -222996209 223996192 -224996175 225996158 -226996141 227996124 -228996107 229996090 -230996073 231996056 -232996039 233996022 -234996005 235995988 -236995971 237995954 -238995937 239995920 -240995903 241995886 -242995869 243995852 -244995835 245995818 -246995801 247995784 -248995767 249995750 -250995733 251995716 -252995699 253995682 -254995665 255995648 -256995631 257995614 -258995597 259995580 -260995563 261995546 -262995529 263995512 -264995495 265995478 -266995461 267995444 -268995427 269995410 -270995393 271995376 -272995359 273995342 -274995325 275995308 -276995291 277995274 -278995257 279995240 -280995223 281995206 -282995189 283995172 -284995155 285995138 -286995121 287995104 -288995087 289995070 -290995053 291995036 -292995019 293995002 -294994985 295994968 -296994951 297994934 -298994917 299994900 -300994883 301994866 -302994849 303994832 -304994815 305994798 -306994781 307994764 -308994747 309994730 -310994713 311994696 -312994679 313994662 -314994645 315994628 -316994611 317994594 -318994577 319994560 -320994543 321994526 -322994509 323994492 -324994475 325994458 -326994441 327994424 -328994407 329994390 -330994373 331994356 -332994339 333994322 -334994305 335994288 -336994271 337994254 -338994237 339994220 -340994203 341994186 -342994169 343994152 -344994135 345994118 -346994101 347994084 -348994067 349994050 -350994033 351994016 -352993999 353993982 -354993965 355993948 -356993931 357993914 -358993897 359993880 -360993863 361993846 -362993829 363993812 -364993795 365993778 -366993761 367993744 -368993727 369993710 -370993693 371993676 -372993659 373993642 -374993625 375993608 -376993591 377993574 -378993557 379993540 -380993523 381993506 -382993489 383993472 -384993455 385993438 -386993421 387993404 -388993387 389993370 -390993353 391993336 -392993319 393993302 -394993285 395993268 -396993251 397993234 -398993217 399993200 -400993183 401993166 -402993149 403993132 -404993115 405993098 -406993081 407993064 -408993047 409993030 -410993013 411992996 -412992979 413992962 -414992945 415992928 -416992911 417992894 -418992877 419992860 -420992843 421992826 -422992809 423992792 -424992775 425992758 -426992741 427992724 -428992707 429992690 -430992673 431992656 -432992639 433992622 -434992605 435992588 -436992571 437992554 -438992537 439992520 -440992503 441992486 -442992469 443992452 -444992435 445992418 -446992401 447992384 -448992367 449992350 -450992333 451992316 -452992299 453992282 -454992265 455992248 -456992231 457992214 -458992197 459992180 -460992163 461992146 -462992129 463992112 -464992095 465992078 -466992061 467992044 -468992027 469992010 -470991993 471991976 -472991959 473991942 -474991925 475991908 -476991891 477991874 -478991857 479991840 -480991823 481991806 -482991789 483991772 -484991755 485991738 -486991721 487991704 -488991687 489991670 -490991653 491991636 -492991619 493991602 -494991585 495991568 -496991551 497991534 -498991517 499991500 -500991483 501991466 -502991449 503991432 -504991415 505991398 -506991381 507991364 -508991347 509991330 -510991313 511991296 -512991279 513991262 -514991245 515991228 -516991211 517991194 -518991177 519991160 -520991143 521991126 -522991109 523991092 -524991075 525991058 -526991041 527991024 -528991007 529990990 -530990973 531990956 -532990939 533990922 -534990905 535990888 -536990871 537990854 -538990837 539990820 -540990803 541990786 -542990769 543990752 -544990735 545990718 -546990701 547990684 -548990667 549990650 -550990633 551990616 -552990599 553990582 -554990565 555990548 -556990531 557990514 -558990497 559990480 -560990463 561990446 -562990429 563990412 -564990395 565990378 -566990361 567990344 -568990327 569990310 -570990293 571990276 -572990259 573990242 -574990225 575990208 -576990191 577990174 -578990157 579990140 -580990123 581990106 -582990089 583990072 -584990055 585990038 -586990021 587990004 -588989987 589989970 -590989953 591989936 -592989919 593989902 -594989885 595989868 -596989851 597989834 -598989817 599989800 -600989783 601989766 -602989749 603989732 -604989715 605989698 -606989681 607989664 -608989647 609989630 -610989613 611989596 -612989579 613989562 -614989545 615989528 -616989511 617989494 -618989477 619989460 -620989443 621989426 -622989409 623989392 -624989375 625989358 -626989341 627989324 -628989307 629989290 -630989273 631989256 -632989239 633989222 -634989205 635989188 -636989171 637989154 -638989137 639989120 -640989103 641989086 -642989069 643989052 -644989035 645989018 -646989001 647988984 -648988967 649988950 -650988933 651988916 -652988899 653988882 -654988865 655988848 -656988831 657988814 -658988797 659988780 -660988763 661988746 -662988729 663988712 -664988695 665988678 -666988661 667988644 -668988627 669988610 -670988593 671988576 -672988559 673988542 -674988525 675988508 -676988491 677988474 -678988457 679988440 -680988423 681988406 -682988389 683988372 -684988355 685988338 -686988321 687988304 -688988287 689988270 -690988253 691988236 -692988219 693988202 -694988185 695988168 -696988151 697988134 -698988117 699988100 -700988083 701988066 -702988049 703988032 -704988015 705987998 -706987981 707987964 -708987947 709987930 -710987913 711987896 -712987879 713987862 -714987845 715987828 -716987811 717987794 -718987777 719987760 -720987743 721987726 -722987709 723987692 -724987675 725987658 -726987641 727987624 -728987607 729987590 -730987573 731987556 -732987539 733987522 -734987505 735987488 -736987471 737987454 -738987437 739987420 -740987403 741987386 -742987369 743987352 -744987335 745987318 -746987301 747987284 -748987267 749987250 -750987233 751987216 -752987199 753987182 -754987165 755987148 -756987131 757987114 -758987097 759987080 -760987063 761987046 -762987029 763987012 -764986995 765986978 -766986961 767986944 -768986927 769986910 -770986893 771986876 -772986859 773986842 -774986825 775986808 -776986791 777986774 -778986757 779986740 -780986723 781986706 -782986689 783986672 -784986655 785986638 -786986621 787986604 -788986587 789986570 -790986553 791986536 -792986519 793986502 -794986485 795986468 -796986451 797986434 -798986417 799986400 -800986383 801986366 -802986349 803986332 -804986315 805986298 -806986281 807986264 -808986247 809986230 -810986213 811986196 -812986179 813986162 -814986145 815986128 -816986111 817986094 -818986077 819986060 -820986043 821986026 -822986009 823985992 -824985975 825985958 -826985941 827985924 -828985907 829985890 -830985873 831985856 -832985839 833985822 -834985805 835985788 -836985771 837985754 -838985737 839985720 -840985703 841985686 -842985669 843985652 -844985635 845985618 -846985601 847985584 -848985567 849985550 -850985533 851985516 -852985499 853985482 -854985465 855985448 -856985431 857985414 -858985397 859985380 -860985363 861985346 -862985329 863985312 -864985295 865985278 -866985261 867985244 -868985227 869985210 -870985193 871985176 -872985159 873985142 -874985125 875985108 -876985091 877985074 -878985057 879985040 -880985023 881985006 -882984989 883984972 -884984955 885984938 -886984921 887984904 -888984887 889984870 -890984853 891984836 -892984819 893984802 -894984785 895984768 -896984751 897984734 -898984717 899984700 -900984683 901984666 -902984649 903984632 -904984615 905984598 -906984581 907984564 -908984547 909984530 -910984513 911984496 -912984479 913984462 -914984445 915984428 -916984411 917984394 -918984377 919984360 -920984343 921984326 -922984309 923984292 -924984275 925984258 -926984241 927984224 -928984207 929984190 -930984173 931984156 -932984139 933984122 -934984105 935984088 -936984071 937984054 -938984037 939984020 -940984003 941983986 -942983969 943983952 -944983935 945983918 -946983901 947983884 -948983867 949983850 -950983833 951983816 -952983799 953983782 -954983765 955983748 -956983731 957983714 -958983697 959983680 -960983663 961983646 -962983629 963983612 -964983595 965983578 -966983561 967983544 -968983527 969983510 -970983493 971983476 -972983459 973983442 -974983425 975983408 -976983391 977983374 -978983357 979983340 -980983323 981983306 -982983289 983983272 -984983255 985983238 -986983221 987983204 -988983187 989983170 -990983153 991983136 -992983119 993983102 -994983085 995983068 -996983051 997983034 -998983017\n', E'-499991500\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'java-sum-of-list'
ON CONFLICT (problem_id, position) DO NOTHING;

-- java: Letter Grade
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('java-letter-grade', E'Letter Grade',
$md$Turn a test score into a letter grade:

| Score | Grade |
| --- | --- |
| 90–100 | A |
| 80–89 | B |
| 70–79 | C |
| 60–69 | D |
| 0–59 | F |

### Input

One integer score (0 ≤ score ≤ 100).

### Output

The letter grade.

### Example

Input:

```
95
```

Output:

```
A
```

Tip: use `if` / `else if` / `else`.$md$,
'easy', 'java',
$code$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        // Your code here
    }
}
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'95\n', E'A\n', TRUE),
    (2, E'72\n', E'C\n', TRUE),
    (3, E'100\n', E'A\n', FALSE),
    (4, E'90\n', E'A\n', FALSE),
    (5, E'89\n', E'B\n', FALSE),
    (6, E'60\n', E'D\n', FALSE),
    (7, E'59\n', E'F\n', FALSE),
    (8, E'0\n', E'F\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'java-letter-grade'
ON CONFLICT (problem_id, position) DO NOTHING;

-- java: Count Words
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('java-count-words', E'Count Words',
$md$Count the words in a line of text. Words are separated by one or more spaces, and there may be spaces at the start or end of the line.

### Input

One line of text, at most 1,000 characters.

### Output

The number of words.

### Example

Input:

```
Hello there world
```

Output:

```
3
```

Watch out: `"a  b".split(" ")` gives three pieces, not two. Try `line.trim().split("\\s+")`, and think about a line with no words at all.$md$,
'medium', 'java',
$code$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String line = in.nextLine();
        // Your code here
    }
}
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'Hello there world\n', E'3\n', TRUE),
    (2, E'  Java   is  cool  \n', E'3\n', TRUE),
    (3, E'single\n', E'1\n', FALSE),
    (4, E'a b c d e f g\n', E'7\n', FALSE),
    (5, E'   \n', E'0\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'java-count-words'
ON CONFLICT (problem_id, position) DO NOTHING;

-- c: Rectangle Area and Perimeter
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('c-rectangle', E'Rectangle Area and Perimeter',
$md$Read the width and height of a rectangle. Print its area on the first line and its perimeter on the second.

### Input

Two integers `w` and `h` separated by a space (1 ≤ w, h ≤ 10,000).

### Output

Two lines: the area (`w × h`), then the perimeter (`2 × (w + h)`).

### Example

Input:

```
3 4
```

Output:

```
12
14
```

Tip: `scanf("%d %d", &w, &h);` reads two numbers.$md$,
'easy', 'c',
$code$#include <stdio.h>

int main(void) {
    // Your code here
    return 0;
}
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'3 4\n', E'12\n14\n', TRUE),
    (2, E'5 5\n', E'25\n20\n', TRUE),
    (3, E'1 1\n', E'1\n4\n', FALSE),
    (4, E'10000 10000\n', E'100000000\n40000\n', FALSE),
    (5, E'7 123\n', E'861\n260\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'c-rectangle'
ON CONFLICT (problem_id, position) DO NOTHING;

-- c: Factorial
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('c-factorial', E'Factorial',
$md$The factorial of `n`, written `n!`, is `1 × 2 × 3 × … × n`. By definition, `0! = 1`. Print `n!`.

### Input

One integer `n` (0 ≤ n ≤ 20).

### Output

The value of `n!`.

### Example

Input:

```
5
```

Output:

```
120
```

Watch out: `13!` is already too big for an `int`. Use `long long` and print it with `%lld`.$md$,
'medium', 'c',
$code$#include <stdio.h>

int main(void) {
    // Your code here
    return 0;
}
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'5\n', E'120\n', TRUE),
    (2, E'0\n', E'1\n', TRUE),
    (3, E'1\n', E'1\n', FALSE),
    (4, E'10\n', E'3628800\n', FALSE),
    (5, E'13\n', E'6227020800\n', FALSE),
    (6, E'20\n', E'2432902008176640000\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'c-factorial'
ON CONFLICT (problem_id, position) DO NOTHING;

-- c: Multiplication Table
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('c-multiplication-table', E'Multiplication Table',
$md$Print the multiplication table for `n`, from `n x 1` to `n x 10`.

### Input

One integer `n` (1 ≤ n ≤ 12).

### Output

Ten lines in the form `n x i = result`.

### Example

Input:

```
3
```

Output:

```
3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
3 x 4 = 12
3 x 5 = 15
3 x 6 = 18
3 x 7 = 21
3 x 8 = 24
3 x 9 = 27
3 x 10 = 30
```

Tip: use a `for` loop from 1 to 10.$md$,
'easy', 'c',
$code$#include <stdio.h>

int main(void) {
    // Your code here
    return 0;
}
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'3\n', E'3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30\n', TRUE),
    (2, E'7\n', E'7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70\n', TRUE),
    (3, E'1\n', E'1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5\n1 x 6 = 6\n1 x 7 = 7\n1 x 8 = 8\n1 x 9 = 9\n1 x 10 = 10\n', FALSE),
    (4, E'12\n', E'12 x 1 = 12\n12 x 2 = 24\n12 x 3 = 36\n12 x 4 = 48\n12 x 5 = 60\n12 x 6 = 72\n12 x 7 = 84\n12 x 8 = 96\n12 x 9 = 108\n12 x 10 = 120\n', FALSE),
    (5, E'9\n', E'9 x 1 = 9\n9 x 2 = 18\n9 x 3 = 27\n9 x 4 = 36\n9 x 5 = 45\n9 x 6 = 54\n9 x 7 = 63\n9 x 8 = 72\n9 x 9 = 81\n9 x 10 = 90\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'c-multiplication-table'
ON CONFLICT (problem_id, position) DO NOTHING;

-- cpp: Biggest Number in a List
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('cpp-biggest-number', E'Biggest Number in a List',
$md$Find the biggest number in a list.

### Input

The first line has `n` (1 ≤ n ≤ 1,000). The second line has `n` integers separated by spaces (each between -1,000,000,000 and 1,000,000,000).

### Output

The biggest number.

### Example

Input:

```
5
4 8 -2 8 1
```

Output:

```
8
```

Watch out: all the numbers can be negative, so don't start your "biggest so far" at 0.$md$,
'easy', 'cpp',
$code$#include <iostream>
using namespace std;

int main() {
    // Your code here
    return 0;
}
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'5\n4 8 -2 8 1\n', E'8\n', TRUE),
    (2, E'1\n7\n', E'7\n', TRUE),
    (3, E'3\n-5 -3 -9\n', E'-3\n', FALSE),
    (4, E'2\n1000000000 -1000000000\n', E'1000000000\n', FALSE),
    (5, E'1000\n-50000 -42081 -34162 -26243 -18324 -10405 -2486 5433 13352 21271 29190 37109 45028 -47056 -39137 -31218 -23299 -15380 -7461 458 8377 16296 24215 32134 40053 47972 -44112 -36193 -28274 -20355 -12436 -4517 3402 11321 19240 27159 35078 42997 -49087 -41168 -33249 -25330 -17411 -9492 -1573 6346 14265 22184 30103 38022 45941 -46143 -38224 -30305 -22386 -14467 -6548 1371 9290 17209 25128 33047 40966 48885 -43199 -35280 -27361 -19442 -11523 -3604 4315 12234 20153 28072 35991 43910 -48174 -40255 -32336 -24417 -16498 -8579 -660 7259 15178 23097 31016 38935 46854 -45230 -37311 -29392 -21473 -13554 -5635 2284 10203 18122 26041 33960 41879 49798 -42286 -34367 -26448 -18529 -10610 -2691 5228 13147 21066 28985 36904 44823 -47261 -39342 -31423 -23504 -15585 -7666 253 8172 16091 24010 31929 39848 47767 -44317 -36398 -28479 -20560 -12641 -4722 3197 11116 19035 26954 34873 42792 -49292 -41373 -33454 -25535 -17616 -9697 -1778 6141 14060 21979 29898 37817 45736 -46348 -38429 -30510 -22591 -14672 -6753 1166 9085 17004 24923 32842 40761 48680 -43404 -35485 -27566 -19647 -11728 -3809 4110 12029 19948 27867 35786 43705 -48379 -40460 -32541 -24622 -16703 -8784 -865 7054 14973 22892 30811 38730 46649 -45435 -37516 -29597 -21678 -13759 -5840 2079 9998 17917 25836 33755 41674 49593 -42491 -34572 -26653 -18734 -10815 -2896 5023 12942 20861 28780 36699 44618 -47466 -39547 -31628 -23709 -15790 -7871 48 7967 15886 23805 31724 39643 47562 -44522 -36603 -28684 -20765 -12846 -4927 2992 10911 18830 26749 34668 42587 -49497 -41578 -33659 -25740 -17821 -9902 -1983 5936 13855 21774 29693 37612 45531 -46553 -38634 -30715 -22796 -14877 -6958 961 8880 16799 24718 32637 40556 48475 -43609 -35690 -27771 -19852 -11933 -4014 3905 11824 19743 27662 35581 43500 -48584 -40665 -32746 -24827 -16908 -8989 -1070 6849 14768 22687 30606 38525 46444 -45640 -37721 -29802 -21883 -13964 -6045 1874 9793 17712 25631 33550 41469 49388 -42696 -34777 -26858 -18939 -11020 -3101 4818 12737 20656 28575 36494 44413 -47671 -39752 -31833 -23914 -15995 -8076 -157 7762 15681 23600 31519 39438 47357 -44727 -36808 -28889 -20970 -13051 -5132 2787 10706 18625 26544 34463 42382 -49702 -41783 -33864 -25945 -18026 -10107 -2188 5731 13650 21569 29488 37407 45326 -46758 -38839 -30920 -23001 -15082 -7163 756 8675 16594 24513 32432 40351 48270 -43814 -35895 -27976 -20057 -12138 -4219 3700 11619 19538 27457 35376 43295 -48789 -40870 -32951 -25032 -17113 -9194 -1275 6644 14563 22482 30401 38320 46239 -45845 -37926 -30007 -22088 -14169 -6250 1669 9588 17507 25426 33345 41264 49183 -42901 -34982 -27063 -19144 -11225 -3306 4613 12532 20451 28370 36289 44208 -47876 -39957 -32038 -24119 -16200 -8281 -362 7557 15476 23395 31314 39233 47152 -44932 -37013 -29094 -21175 -13256 -5337 2582 10501 18420 26339 34258 42177 -49907 -41988 -34069 -26150 -18231 -10312 -2393 5526 13445 21364 29283 37202 45121 -46963 -39044 -31125 -23206 -15287 -7368 551 8470 16389 24308 32227 40146 48065 -44019 -36100 -28181 -20262 -12343 -4424 3495 11414 19333 27252 35171 43090 -48994 -41075 -33156 -25237 -17318 -9399 -1480 6439 14358 22277 30196 38115 46034 -46050 -38131 -30212 -22293 -14374 -6455 1464 9383 17302 25221 33140 41059 48978 -43106 -35187 -27268 -19349 -11430 -3511 4408 12327 20246 28165 36084 44003 -48081 -40162 -32243 -24324 -16405 -8486 -567 7352 15271 23190 31109 39028 46947 -45137 -37218 -29299 -21380 -13461 -5542 2377 10296 18215 26134 34053 41972 49891 -42193 -34274 -26355 -18436 -10517 -2598 5321 13240 21159 29078 36997 44916 -47168 -39249 -31330 -23411 -15492 -7573 346 8265 16184 24103 32022 39941 47860 -44224 -36305 -28386 -20467 -12548 -4629 3290 11209 19128 27047 34966 42885 -49199 -41280 -33361 -25442 -17523 -9604 -1685 6234 14153 22072 29991 37910 45829 -46255 -38336 -30417 -22498 -14579 -6660 1259 9178 17097 25016 32935 40854 48773 -43311 -35392 -27473 -19554 -11635 -3716 4203 12122 20041 27960 35879 43798 -48286 -40367 -32448 -24529 -16610 -8691 -772 7147 15066 22985 30904 38823 46742 -45342 -37423 -29504 -21585 -13666 -5747 2172 10091 18010 25929 33848 41767 49686 -42398 -34479 -26560 -18641 -10722 -2803 5116 13035 20954 28873 36792 44711 -47373 -39454 -31535 -23616 -15697 -7778 141 8060 15979 23898 31817 39736 47655 -44429 -36510 -28591 -20672 -12753 -4834 3085 11004 18923 26842 34761 42680 -49404 -41485 -33566 -25647 -17728 -9809 -1890 6029 13948 21867 29786 37705 45624 -46460 -38541 -30622 -22703 -14784 -6865 1054 8973 16892 24811 32730 40649 48568 -43516 -35597 -27678 -19759 -11840 -3921 3998 11917 19836 27755 35674 43593 -48491 -40572 -32653 -24734 -16815 -8896 -977 6942 14861 22780 30699 38618 46537 -45547 -37628 -29709 -21790 -13871 -5952 1967 9886 17805 25724 33643 41562 49481 -42603 -34684 -26765 -18846 -10927 -3008 4911 12830 20749 28668 36587 44506 -47578 -39659 -31740 -23821 -15902 -7983 -64 7855 15774 23693 31612 39531 47450 -44634 -36715 -28796 -20877 -12958 -5039 2880 10799 18718 26637 34556 42475 -49609 -41690 -33771 -25852 -17933 -10014 -2095 5824 13743 21662 29581 37500 45419 -46665 -38746 -30827 -22908 -14989 -7070 849 8768 16687 24606 32525 40444 48363 -43721 -35802 -27883 -19964 -12045 -4126 3793 11712 19631 27550 35469 43388 -48696 -40777 -32858 -24939 -17020 -9101 -1182 6737 14656 22575 30494 38413 46332 -45752 -37833 -29914 -21995 -14076 -6157 1762 9681 17600 25519 33438 41357 49276 -42808 -34889 -26970 -19051 -11132 -3213 4706 12625 20544 28463 36382 44301 -47783 -39864 -31945 -24026 -16107 -8188 -269 7650 15569 23488 31407 39326 47245 -44839 -36920 -29001 -21082 -13163 -5244 2675 10594 18513 26432 34351 42270 -49814 -41895 -33976 -26057 -18138 -10219 -2300 5619 13538 21457 29376 37295 45214 -46870 -38951 -31032 -23113 -15194 -7275 644 8563 16482 24401 32320 40239 48158 -43926 -36007 -28088 -20169 -12250 -4331 3588 11507 19426 27345 35264 43183 -48901 -40982 -33063 -25144 -17225 -9306 -1387 6532 14451 22370 30289 38208 46127 -45957 -38038 -30119 -22200 -14281 -6362 1557 9476 17395 25314 33233 41152 49071 -43013 -35094 -27175 -19256 -11337 -3418 4501 12420 20339 28258 36177 44096 -47988 -40069 -32150 -24231 -16312 -8393 -474 7445 15364 23283 31202 39121 47040 -45044 -37125 -29206 -21287 -13368 -5449 2470 10389 18308 26227 34146 42065 49984 -42100 -34181 -26262 -18343 -10424 -2505 5414 13333 21252 29171 37090 45009 -47075 -39156\n', E'49984\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'cpp-biggest-number'
ON CONFLICT (problem_id, position) DO NOTHING;

-- cpp: Palindrome Check
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('cpp-palindrome', E'Palindrome Check',
$md$A palindrome reads the same forwards and backwards, like `racecar`. Check whether a word is a palindrome.

### Input

One word of lowercase letters (1 to 1,000 letters).

### Output

`YES` if the word is a palindrome, otherwise `NO`.

### Example

Input:

```
racecar
```

Output:

```
YES
```

Tip: compare the first letter with the last, the second with the second-to-last, and so on.$md$,
'easy', 'cpp',
$code$#include <iostream>
#include <string>
using namespace std;

int main() {
    string word;
    cin >> word;
    // Your code here
    return 0;
}
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'racecar\n', E'YES\n', TRUE),
    (2, E'hello\n', E'NO\n', TRUE),
    (3, E'a\n', E'YES\n', FALSE),
    (4, E'abba\n', E'YES\n', FALSE),
    (5, E'abca\n', E'NO\n', FALSE),
    (6, E'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxyxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\n', E'NO\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'cpp-palindrome'
ON CONFLICT (problem_id, position) DO NOTHING;

-- cpp: Sort the Numbers
INSERT INTO problems (slug, title, description_md, difficulty, language, starter_code, time_limit_ms)
VALUES ('cpp-sort-numbers', E'Sort the Numbers',
$md$Sort a list of numbers from smallest to largest.

### Input

The first line has `n` (1 ≤ n ≤ 1,000). The second line has `n` integers separated by spaces (each between -1,000,000 and 1,000,000).

### Output

One line with the numbers in order, separated by single spaces.

### Example

Input:

```
5
3 1 4 1 5
```

Output:

```
1 1 3 4 5
```

Tip: `#include <algorithm>` and `sort(v.begin(), v.end());` sorts a `vector`.$md$,
'medium', 'cpp',
$code$#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    // Your code here
    return 0;
}
$code$,
2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'5\n3 1 4 1 5\n', E'1 1 3 4 5\n', TRUE),
    (2, E'3\n-2 10 0\n', E'-2 0 10\n', TRUE),
    (3, E'1\n9\n', E'9\n', FALSE),
    (4, E'5\n5 4 3 2 1\n', E'1 2 3 4 5\n', FALSE),
    (5, E'1000\n-1000000 -895271 -790542 -685813 -581084 -476355 -371626 -266897 -162168 -57439 47290 152019 256748 361477 466206 570935 675664 780393 885122 989851 -905421 -800692 -695963 -591234 -486505 -381776 -277047 -172318 -67589 37140 141869 246598 351327 456056 560785 665514 770243 874972 979701 -915571 -810842 -706113 -601384 -496655 -391926 -287197 -182468 -77739 26990 131719 236448 341177 445906 550635 655364 760093 864822 969551 -925721 -820992 -716263 -611534 -506805 -402076 -297347 -192618 -87889 16840 121569 226298 331027 435756 540485 645214 749943 854672 959401 -935871 -831142 -726413 -621684 -516955 -412226 -307497 -202768 -98039 6690 111419 216148 320877 425606 530335 635064 739793 844522 949251 -946021 -841292 -736563 -631834 -527105 -422376 -317647 -212918 -108189 -3460 101269 205998 310727 415456 520185 624914 729643 834372 939101 -956171 -851442 -746713 -641984 -537255 -432526 -327797 -223068 -118339 -13610 91119 195848 300577 405306 510035 614764 719493 824222 928951 -966321 -861592 -756863 -652134 -547405 -442676 -337947 -233218 -128489 -23760 80969 185698 290427 395156 499885 604614 709343 814072 918801 -976471 -871742 -767013 -662284 -557555 -452826 -348097 -243368 -138639 -33910 70819 175548 280277 385006 489735 594464 699193 803922 908651 -986621 -881892 -777163 -672434 -567705 -462976 -358247 -253518 -148789 -44060 60669 165398 270127 374856 479585 584314 689043 793772 898501 -996771 -892042 -787313 -682584 -577855 -473126 -368397 -263668 -158939 -54210 50519 155248 259977 364706 469435 574164 678893 783622 888351 993080 -902192 -797463 -692734 -588005 -483276 -378547 -273818 -169089 -64360 40369 145098 249827 354556 459285 564014 668743 773472 878201 982930 -912342 -807613 -702884 -598155 -493426 -388697 -283968 -179239 -74510 30219 134948 239677 344406 449135 553864 658593 763322 868051 972780 -922492 -817763 -713034 -608305 -503576 -398847 -294118 -189389 -84660 20069 124798 229527 334256 438985 543714 648443 753172 857901 962630 -932642 -827913 -723184 -618455 -513726 -408997 -304268 -199539 -94810 9919 114648 219377 324106 428835 533564 638293 743022 847751 952480 -942792 -838063 -733334 -628605 -523876 -419147 -314418 -209689 -104960 -231 104498 209227 313956 418685 523414 628143 732872 837601 942330 -952942 -848213 -743484 -638755 -534026 -429297 -324568 -219839 -115110 -10381 94348 199077 303806 408535 513264 617993 722722 827451 932180 -963092 -858363 -753634 -648905 -544176 -439447 -334718 -229989 -125260 -20531 84198 188927 293656 398385 503114 607843 712572 817301 922030 -973242 -868513 -763784 -659055 -554326 -449597 -344868 -240139 -135410 -30681 74048 178777 283506 388235 492964 597693 702422 807151 911880 -983392 -878663 -773934 -669205 -564476 -459747 -355018 -250289 -145560 -40831 63898 168627 273356 378085 482814 587543 692272 797001 901730 -993542 -888813 -784084 -679355 -574626 -469897 -365168 -260439 -155710 -50981 53748 158477 263206 367935 472664 577393 682122 786851 891580 996309 -898963 -794234 -689505 -584776 -480047 -375318 -270589 -165860 -61131 43598 148327 253056 357785 462514 567243 671972 776701 881430 986159 -909113 -804384 -699655 -594926 -490197 -385468 -280739 -176010 -71281 33448 138177 242906 347635 452364 557093 661822 766551 871280 976009 -919263 -814534 -709805 -605076 -500347 -395618 -290889 -186160 -81431 23298 128027 232756 337485 442214 546943 651672 756401 861130 965859 -929413 -824684 -719955 -615226 -510497 -405768 -301039 -196310 -91581 13148 117877 222606 327335 432064 536793 641522 746251 850980 955709 -939563 -834834 -730105 -625376 -520647 -415918 -311189 -206460 -101731 2998 107727 212456 317185 421914 526643 631372 736101 840830 945559 -949713 -844984 -740255 -635526 -530797 -426068 -321339 -216610 -111881 -7152 97577 202306 307035 411764 516493 621222 725951 830680 935409 -959863 -855134 -750405 -645676 -540947 -436218 -331489 -226760 -122031 -17302 87427 192156 296885 401614 506343 611072 715801 820530 925259 -970013 -865284 -760555 -655826 -551097 -446368 -341639 -236910 -132181 -27452 77277 182006 286735 391464 496193 600922 705651 810380 915109 -980163 -875434 -770705 -665976 -561247 -456518 -351789 -247060 -142331 -37602 67127 171856 276585 381314 486043 590772 695501 800230 904959 -990313 -885584 -780855 -676126 -571397 -466668 -361939 -257210 -152481 -47752 56977 161706 266435 371164 475893 580622 685351 790080 894809 999538 -895734 -791005 -686276 -581547 -476818 -372089 -267360 -162631 -57902 46827 151556 256285 361014 465743 570472 675201 779930 884659 989388 -905884 -801155 -696426 -591697 -486968 -382239 -277510 -172781 -68052 36677 141406 246135 350864 455593 560322 665051 769780 874509 979238 -916034 -811305 -706576 -601847 -497118 -392389 -287660 -182931 -78202 26527 131256 235985 340714 445443 550172 654901 759630 864359 969088 -926184 -821455 -716726 -611997 -507268 -402539 -297810 -193081 -88352 16377 121106 225835 330564 435293 540022 644751 749480 854209 958938 -936334 -831605 -726876 -622147 -517418 -412689 -307960 -203231 -98502 6227 110956 215685 320414 425143 529872 634601 739330 844059 948788 -946484 -841755 -737026 -632297 -527568 -422839 -318110 -213381 -108652 -3923 100806 205535 310264 414993 519722 624451 729180 833909 938638 -956634 -851905 -747176 -642447 -537718 -432989 -328260 -223531 -118802 -14073 90656 195385 300114 404843 509572 614301 719030 823759 928488 -966784 -862055 -757326 -652597 -547868 -443139 -338410 -233681 -128952 -24223 80506 185235 289964 394693 499422 604151 708880 813609 918338 -976934 -872205 -767476 -662747 -558018 -453289 -348560 -243831 -139102 -34373 70356 175085 279814 384543 489272 594001 698730 803459 908188 -987084 -882355 -777626 -672897 -568168 -463439 -358710 -253981 -149252 -44523 60206 164935 269664 374393 479122 583851 688580 793309 898038 -997234 -892505 -787776 -683047 -578318 -473589 -368860 -264131 -159402 -54673 50056 154785 259514 364243 468972 573701 678430 783159 887888 992617 -902655 -797926 -693197 -588468 -483739 -379010 -274281 -169552 -64823 39906 144635 249364 354093 458822 563551 668280 773009 877738 982467 -912805 -808076 -703347 -598618 -493889 -389160 -284431 -179702 -74973 29756 134485 239214 343943 448672 553401 658130 762859 867588 972317 -922955 -818226 -713497 -608768 -504039 -399310 -294581 -189852 -85123 19606 124335 229064 333793 438522 543251 647980 752709 857438 962167 -933105 -828376 -723647 -618918 -514189 -409460 -304731 -200002 -95273 9456 114185 218914 323643 428372 533101 637830 742559 847288 952017 -943255 -838526 -733797 -629068 -524339 -419610 -314881 -210152 -105423 -694 104035 208764 313493 418222 522951 627680 732409 837138 941867 -953405 -848676 -743947 -639218 -534489 -429760 -325031 -220302 -115573 -10844 93885 198614 303343 408072 512801 617530 722259 826988 931717 -963555 -858826 -754097 -649368 -544639 -439910 -335181 -230452 -125723 -20994 83735 188464 293193 397922 502651 607380 712109 816838 921567 -973705 -868976 -764247 -659518 -554789 -450060 -345331 -240602 -135873 -31144 73585 178314 283043 387772 492501 597230 701959 806688 911417 -983855 -879126 -774397 -669668 -564939 -460210 -355481 -250752 -146023 -41294 63435 168164 272893 377622 482351 587080 691809 796538 901267 -994005 -889276 -784547 -679818 -575089 -470360 -365631 -260902 -156173 -51444 53285 158014 262743 367472 472201 576930 681659 786388 891117 995846 -899426 -794697 -689968 -585239 -480510 -375781\n', E'-1000000 -997234 -996771 -994005 -993542 -990313 -987084 -986621 -983855 -983392 -980163 -976934 -976471 -973705 -973242 -970013 -966784 -966321 -963555 -963092 -959863 -956634 -956171 -953405 -952942 -949713 -946484 -946021 -943255 -942792 -939563 -936334 -935871 -933105 -932642 -929413 -926184 -925721 -922955 -922492 -919263 -916034 -915571 -912805 -912342 -909113 -905884 -905421 -902655 -902192 -899426 -898963 -895734 -895271 -892505 -892042 -889276 -888813 -885584 -882355 -881892 -879126 -878663 -875434 -872205 -871742 -868976 -868513 -865284 -862055 -861592 -858826 -858363 -855134 -851905 -851442 -848676 -848213 -844984 -841755 -841292 -838526 -838063 -834834 -831605 -831142 -828376 -827913 -824684 -821455 -820992 -818226 -817763 -814534 -811305 -810842 -808076 -807613 -804384 -801155 -800692 -797926 -797463 -794697 -794234 -791005 -790542 -787776 -787313 -784547 -784084 -780855 -777626 -777163 -774397 -773934 -770705 -767476 -767013 -764247 -763784 -760555 -757326 -756863 -754097 -753634 -750405 -747176 -746713 -743947 -743484 -740255 -737026 -736563 -733797 -733334 -730105 -726876 -726413 -723647 -723184 -719955 -716726 -716263 -713497 -713034 -709805 -706576 -706113 -703347 -702884 -699655 -696426 -695963 -693197 -692734 -689968 -689505 -686276 -685813 -683047 -682584 -679818 -679355 -676126 -672897 -672434 -669668 -669205 -665976 -662747 -662284 -659518 -659055 -655826 -652597 -652134 -649368 -648905 -645676 -642447 -641984 -639218 -638755 -635526 -632297 -631834 -629068 -628605 -625376 -622147 -621684 -618918 -618455 -615226 -611997 -611534 -608768 -608305 -605076 -601847 -601384 -598618 -598155 -594926 -591697 -591234 -588468 -588005 -585239 -584776 -581547 -581084 -578318 -577855 -575089 -574626 -571397 -568168 -567705 -564939 -564476 -561247 -558018 -557555 -554789 -554326 -551097 -547868 -547405 -544639 -544176 -540947 -537718 -537255 -534489 -534026 -530797 -527568 -527105 -524339 -523876 -520647 -517418 -516955 -514189 -513726 -510497 -507268 -506805 -504039 -503576 -500347 -497118 -496655 -493889 -493426 -490197 -486968 -486505 -483739 -483276 -480510 -480047 -476818 -476355 -473589 -473126 -470360 -469897 -466668 -463439 -462976 -460210 -459747 -456518 -453289 -452826 -450060 -449597 -446368 -443139 -442676 -439910 -439447 -436218 -432989 -432526 -429760 -429297 -426068 -422839 -422376 -419610 -419147 -415918 -412689 -412226 -409460 -408997 -405768 -402539 -402076 -399310 -398847 -395618 -392389 -391926 -389160 -388697 -385468 -382239 -381776 -379010 -378547 -375781 -375318 -372089 -371626 -368860 -368397 -365631 -365168 -361939 -358710 -358247 -355481 -355018 -351789 -348560 -348097 -345331 -344868 -341639 -338410 -337947 -335181 -334718 -331489 -328260 -327797 -325031 -324568 -321339 -318110 -317647 -314881 -314418 -311189 -307960 -307497 -304731 -304268 -301039 -297810 -297347 -294581 -294118 -290889 -287660 -287197 -284431 -283968 -280739 -277510 -277047 -274281 -273818 -270589 -267360 -266897 -264131 -263668 -260902 -260439 -257210 -253981 -253518 -250752 -250289 -247060 -243831 -243368 -240602 -240139 -236910 -233681 -233218 -230452 -229989 -226760 -223531 -223068 -220302 -219839 -216610 -213381 -212918 -210152 -209689 -206460 -203231 -202768 -200002 -199539 -196310 -193081 -192618 -189852 -189389 -186160 -182931 -182468 -179702 -179239 -176010 -172781 -172318 -169552 -169089 -165860 -162631 -162168 -159402 -158939 -156173 -155710 -152481 -149252 -148789 -146023 -145560 -142331 -139102 -138639 -135873 -135410 -132181 -128952 -128489 -125723 -125260 -122031 -118802 -118339 -115573 -115110 -111881 -108652 -108189 -105423 -104960 -101731 -98502 -98039 -95273 -94810 -91581 -88352 -87889 -85123 -84660 -81431 -78202 -77739 -74973 -74510 -71281 -68052 -67589 -64823 -64360 -61131 -57902 -57439 -54673 -54210 -51444 -50981 -47752 -44523 -44060 -41294 -40831 -37602 -34373 -33910 -31144 -30681 -27452 -24223 -23760 -20994 -20531 -17302 -14073 -13610 -10844 -10381 -7152 -3923 -3460 -694 -231 2998 6227 6690 9456 9919 13148 16377 16840 19606 20069 23298 26527 26990 29756 30219 33448 36677 37140 39906 40369 43598 46827 47290 50056 50519 53285 53748 56977 60206 60669 63435 63898 67127 70356 70819 73585 74048 77277 80506 80969 83735 84198 87427 90656 91119 93885 94348 97577 100806 101269 104035 104498 107727 110956 111419 114185 114648 117877 121106 121569 124335 124798 128027 131256 131719 134485 134948 138177 141406 141869 144635 145098 148327 151556 152019 154785 155248 158014 158477 161706 164935 165398 168164 168627 171856 175085 175548 178314 178777 182006 185235 185698 188464 188927 192156 195385 195848 198614 199077 202306 205535 205998 208764 209227 212456 215685 216148 218914 219377 222606 225835 226298 229064 229527 232756 235985 236448 239214 239677 242906 246135 246598 249364 249827 253056 256285 256748 259514 259977 262743 263206 266435 269664 270127 272893 273356 276585 279814 280277 283043 283506 286735 289964 290427 293193 293656 296885 300114 300577 303343 303806 307035 310264 310727 313493 313956 317185 320414 320877 323643 324106 327335 330564 331027 333793 334256 337485 340714 341177 343943 344406 347635 350864 351327 354093 354556 357785 361014 361477 364243 364706 367472 367935 371164 374393 374856 377622 378085 381314 384543 385006 387772 388235 391464 394693 395156 397922 398385 401614 404843 405306 408072 408535 411764 414993 415456 418222 418685 421914 425143 425606 428372 428835 432064 435293 435756 438522 438985 442214 445443 445906 448672 449135 452364 455593 456056 458822 459285 462514 465743 466206 468972 469435 472201 472664 475893 479122 479585 482351 482814 486043 489272 489735 492501 492964 496193 499422 499885 502651 503114 506343 509572 510035 512801 513264 516493 519722 520185 522951 523414 526643 529872 530335 533101 533564 536793 540022 540485 543251 543714 546943 550172 550635 553401 553864 557093 560322 560785 563551 564014 567243 570472 570935 573701 574164 576930 577393 580622 583851 584314 587080 587543 590772 594001 594464 597230 597693 600922 604151 604614 607380 607843 611072 614301 614764 617530 617993 621222 624451 624914 627680 628143 631372 634601 635064 637830 638293 641522 644751 645214 647980 648443 651672 654901 655364 658130 658593 661822 665051 665514 668280 668743 671972 675201 675664 678430 678893 681659 682122 685351 688580 689043 691809 692272 695501 698730 699193 701959 702422 705651 708880 709343 712109 712572 715801 719030 719493 722259 722722 725951 729180 729643 732409 732872 736101 739330 739793 742559 743022 746251 749480 749943 752709 753172 756401 759630 760093 762859 763322 766551 769780 770243 773009 773472 776701 779930 780393 783159 783622 786388 786851 790080 793309 793772 796538 797001 800230 803459 803922 806688 807151 810380 813609 814072 816838 817301 820530 823759 824222 826988 827451 830680 833909 834372 837138 837601 840830 844059 844522 847288 847751 850980 854209 854672 857438 857901 861130 864359 864822 867588 868051 871280 874509 874972 877738 878201 881430 884659 885122 887888 888351 891117 891580 894809 898038 898501 901267 901730 904959 908188 908651 911417 911880 915109 918338 918801 921567 922030 925259 928488 928951 931717 932180 935409 938638 939101 941867 942330 945559 948788 949251 952017 952480 955709 958938 959401 962167 962630 965859 969088 969551 972317 972780 976009 979238 979701 982467 982930 986159 989388 989851 992617 993080 995846 996309 999538\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'cpp-sort-numbers'
ON CONFLICT (problem_id, position) DO NOTHING;

-- Any language: Two Sum (from the discussion demo) gets a full statement and tests.
UPDATE problems SET description_md = $md$Given a list of integers and a target, find two distinct positions whose values add up to the target.

### Input

The first line has `n` (2 ≤ n ≤ 1,000) and the `target`. The second line has the `n` integers. There is exactly one answer.

### Output

The two positions, counting from 1, smallest first, separated by a space.

### Example

Input:

```
4 9
2 7 11 15
```

Output:

```
1 2
```$md$
WHERE slug = 'discussion-demo-two-sum' AND description_md NOT LIKE '%### Input%';

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'4 9\n2 7 11 15\n', E'1 2\n', TRUE),
    (2, E'3 6\n3 2 4\n', E'2 3\n', TRUE),
    (3, E'4 0\n-3 5 3 8\n', E'1 3\n', FALSE),
    (4, E'3 10\n5 1 5\n', E'1 3\n', FALSE),
    (5, E'1000 2001\n2 4 6 8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 44 46 48 50 52 54 56 58 60 62 64 66 68 70 72 74 76 78 80 82 84 86 88 90 92 94 96 98 100 102 104 106 108 110 112 114 116 118 120 122 124 126 128 130 132 134 136 138 140 142 144 146 148 150 152 154 156 158 160 162 164 166 168 170 172 174 176 178 180 182 184 186 188 190 192 194 196 198 200 202 204 206 208 210 212 214 216 218 220 222 224 226 228 230 232 234 236 238 240 242 244 246 1 250 252 254 256 258 260 262 264 266 268 270 272 274 276 278 280 282 284 286 288 290 292 294 296 298 300 302 304 306 308 310 312 314 316 318 320 322 324 326 328 330 332 334 336 338 340 342 344 346 348 350 352 354 356 358 360 362 364 366 368 370 372 374 376 378 380 382 384 386 388 390 392 394 396 398 400 402 404 406 408 410 412 414 416 418 420 422 424 426 428 430 432 434 436 438 440 442 444 446 448 450 452 454 456 458 460 462 464 466 468 470 472 474 476 478 480 482 484 486 488 490 492 494 496 498 500 502 504 506 508 510 512 514 516 518 520 522 524 526 528 530 532 534 536 538 540 542 544 546 548 550 552 554 556 558 560 562 564 566 568 570 572 574 576 578 580 582 584 586 588 590 592 594 596 598 600 602 604 606 608 610 612 614 616 618 620 622 624 626 628 630 632 634 636 638 640 642 644 646 648 650 652 654 656 658 660 662 664 666 668 670 672 674 676 678 680 682 684 686 688 690 692 694 696 698 700 702 704 706 708 710 712 714 716 718 720 722 724 726 728 730 732 734 736 738 740 742 744 746 748 750 752 754 756 758 760 762 764 766 768 770 772 774 776 778 780 782 784 786 788 790 792 794 796 798 800 802 804 806 808 810 812 814 816 818 820 822 824 826 828 830 832 834 836 838 840 842 844 846 848 850 852 854 856 858 860 862 864 866 868 870 872 874 876 878 880 882 884 886 888 890 892 894 896 898 900 902 904 906 908 910 912 914 916 918 920 922 924 926 928 930 932 934 936 938 940 942 944 946 948 950 952 954 956 958 960 962 964 966 968 970 972 974 976 978 980 982 984 986 988 990 992 994 996 998 1000 1002 1004 1006 1008 1010 1012 1014 1016 1018 1020 1022 1024 1026 1028 1030 1032 1034 1036 1038 1040 1042 1044 1046 1048 1050 1052 1054 1056 1058 1060 1062 1064 1066 1068 1070 1072 1074 1076 1078 1080 1082 1084 1086 1088 1090 1092 1094 1096 1098 1100 1102 1104 1106 1108 1110 1112 1114 1116 1118 1120 1122 1124 1126 1128 1130 1132 1134 1136 1138 1140 1142 1144 1146 1148 1150 1152 1154 1156 1158 1160 1162 1164 1166 1168 1170 1172 1174 1176 1178 1180 1182 1184 1186 1188 1190 1192 1194 1196 1198 1200 1202 1204 1206 1208 1210 1212 1214 1216 1218 1220 1222 1224 1226 1228 1230 1232 1234 1236 1238 1240 1242 1244 1246 1248 1250 1252 1254 1256 1258 1260 1262 1264 1266 1268 1270 1272 1274 1276 1278 1280 1282 1284 1286 1288 1290 1292 1294 1296 1298 1300 1302 1304 1306 1308 1310 1312 1314 1316 1318 1320 1322 1324 1326 1328 1330 1332 1334 1336 1338 1340 1342 1344 1346 1348 1350 1352 1354 1356 1358 1360 1362 1364 1366 1368 1370 1372 1374 1376 1378 1380 1382 1384 1386 1388 1390 1392 1394 1396 1398 1400 1402 1404 1406 1408 1410 1412 1414 1416 1418 1420 1422 1424 1426 1428 1430 1432 1434 1436 1438 1440 1442 1444 1446 1448 1450 1452 1454 1456 1458 1460 1462 1464 1466 1468 1470 1472 1474 1476 1478 1480 1482 1484 1486 1488 1490 1492 1494 1496 1498 1500 1502 1504 1506 1508 1510 1512 1514 1516 1518 1520 1522 1524 1526 1528 1530 1532 1534 1536 1538 1540 1542 1544 1546 1548 1550 1552 1554 1556 1558 1560 1562 1564 1566 1568 1570 1572 1574 1576 1578 1580 1582 1584 1586 1588 1590 1592 1594 1596 1598 1600 1602 1604 1606 1608 1610 1612 1614 1616 1618 1620 1622 1624 1626 1628 1630 1632 1634 1636 1638 1640 1642 1644 1646 1648 1650 1652 1654 1656 1658 1660 1662 1664 1666 1668 1670 1672 1674 1676 1678 1680 1682 1684 1686 1688 1690 1692 1694 1696 1698 1700 1702 1704 1706 1708 1710 1712 1714 1716 1718 1720 1722 1724 1726 1728 1730 1732 1734 1736 1738 1740 1742 1744 1746 1748 1750 1752 1754 1756 1758 1760 1762 1764 1766 1768 1770 1772 1774 1776 1778 1780 1782 1784 1786 1788 1790 1792 1794 1796 1798 1800 1802 1804 1806 1808 1810 1812 1814 1816 1818 1820 1822 1824 1826 1828 1830 1832 1834 1836 1838 1840 1842 1844 1846 1848 1850 1852 1854 1856 1858 1860 1862 1864 1866 1868 1870 1872 1874 1876 1878 1880 1882 1884 1886 1888 1890 1892 1894 1896 1898 1900 1902 1904 1906 1908 1910 1912 1914 1916 1918 1920 1922 1924 1926 1928 1930 1932 1934 1936 1938 1940 1942 1944 1946 1948 1950 1952 1954 1956 1958 1960 1962 1964 1966 1968 1970 1972 1974 1976 1978 1980 1982 1984 1986 1988 1990 1992 1994 1996 1998 2000\n', E'124 1000\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'discussion-demo-two-sum'
ON CONFLICT (problem_id, position) DO NOTHING;
