// Généré par « npm run build » depuis src/justifier.js : ne pas modifier.
// Contient fast-justify, hyphen et des motifs de césure de hyph-utf8, sous les licences ci-dessous.
/*!
 * fast-justify 0.0.7 — https://github.com/aidenybai/fast-justify
 *
 * MIT License
 *
 * Copyright (c) 2026 Aiden Bai
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * ---
 *
 * hyphen 1.14.1 — https://github.com/ytiurin/hyphen
 *
 * ISC License (ISC)
 *
 * Copyright (c) 2026, Yevhen Tiurin <yevhentiurin@gmail.com>
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * Motifs de césure français (hyph-fr.tex V2.13 2016/05/12, paquet hyph-utf8,
 * http://www.hyphenation.org/tex), repris par hyphen
 *
 * Copyright (C) 1994-2002 Daniel Flipo, Bernard Gaulle, 2016 Arthur Reutenauer
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * ---
 *
 * Motifs de césure italiens (hyph-it.tex 4.9 2014/04/22, paquet hyph-utf8,
 * http://www.hyphenation.org/tex), repris par hyphen ; disponibles sous LPPL 1.3
 * ou MIT, utilisés ici sous licence MIT
 *
 * Copyright (C) 2008-2011 Claudio Beccari
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 *
 * ---
 *
 * Motifs de césure anglais (hyph-en-us.tex) et espagnols (hyph-es.tex) :
 * voir leurs notices à la fin de ce fichier.
 */
var justification = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e2) {
      throw mod = 0, e2;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // node_modules/hyphen/hyphen.js
  var require_hyphen = __commonJS({
    "node_modules/hyphen/hyphen.js"(exports, module) {
      (function(root, factory) {
        if (typeof define === "function" && define.amd) {
          define([], factory);
        } else if (typeof module === "object" && module.exports) {
          module.exports = factory();
        } else {
          root.createHyphenator = factory();
        }
      })(exports, function() {
        function createTextReader(setup) {
          var char1 = "";
          var char2 = "";
          var i5 = 0;
          var verifier = setup();
          return function(text) {
            while (i5 < text.length) {
              char1 = text.charAt(i5++);
              char2 = text.charAt(i5);
              var verified = verifier(char1, char2);
              if (verified !== void 0) {
                return verified;
              }
            }
          };
        }
        var isNotLetter = RegExp.prototype.test.bind(
          /\s|(?![\'])[\!-\@\[-\`\{-\~\u2013-\u203C]/
        );
        function createHTMLVerifier() {
          var skip = false;
          return function(accumulate, chars) {
            if (skip) {
              if (chars[0] === ">") {
                accumulate();
                skip = false;
              }
            } else if (chars[0] === "<" && (!isNotLetter(chars[1]) || chars[1] === "/")) {
              skip = true;
            }
            return skip;
          };
        }
        function createHyphenCharVerifier(hyphenChar) {
          var skip = false;
          return function(accumulate, chars) {
            if (skip) {
              if (!isNotLetter(chars[0]) && isNotLetter(chars[1])) {
                accumulate();
                skip = false;
              }
            } else if (!isNotLetter(chars[0]) && chars[1] === hyphenChar) {
              skip = true;
            }
            return skip;
          };
        }
        function createHyphenationVerifier(verifiers, minWordLength) {
          return function() {
            var accum0 = "";
            var accum = "";
            function accumulate() {
              accum0 += accum;
              accum = "";
            }
            function resolveWith(value) {
              accum0 = "";
              accum = "";
              return value;
            }
            return function(char1, char2) {
              accum += char1;
              var skip = verifiers.reduce(function(skip2, verify) {
                return skip2 || verify(accumulate, [char1, char2]);
              }, false);
              if (!skip) {
                if (isNotLetter(char1) && !isNotLetter(char2)) {
                  accumulate();
                }
                if (!isNotLetter(char1) && isNotLetter(char2)) {
                  if (accum.length >= minWordLength) {
                    return resolveWith([accum0, accum]);
                  } else {
                    accumulate();
                  }
                }
              }
              if (char2 === "") {
                if (accum.length < minWordLength || skip) {
                  accumulate();
                }
                return resolveWith([accum0, accum]);
              }
            };
          };
        }
        function levelsToMarkers(levels) {
          var markers = [];
          for (var i5 = 0; i5 < levels.length; i5++)
            if ((levels[i5] & 1) === 1) markers.push(i5);
          return markers;
        }
        function insertChar(text, hyphenChar, markers) {
          if (markers.length === 0) {
            return text;
          }
          var resultText = [text.slice(0, markers[0])];
          if (markers.length > 1)
            for (var i5 = 0, j2 = 1; j2 < markers.length; i5++, j2++) {
              resultText.push(text.slice(markers[i5], markers[j2]));
            }
          resultText.push(text.slice(markers[markers.length - 1]));
          return resultText.join(hyphenChar);
        }
        function markersFromExceptionsDefinition(exceptionsList) {
          return exceptionsList.reduce(function(markersDict, definition) {
            var i5 = 0, markers = [];
            while ((i5 = definition.indexOf("-", i5 + 1)) > -1) {
              markers.push(i5);
            }
            markersDict[definition.toLocaleLowerCase().replace(/\-/g, "")] = markers;
            return markersDict;
          }, {});
        }
        function createCharIterator(str) {
          var i5 = 0;
          function nextChar() {
            return str[i5++];
          }
          return nextChar;
        }
        function createStringSlicer(str) {
          var i5 = 0, slice = str;
          function next() {
            slice = str.slice(i5++);
            if (slice.length < 3) {
              return;
            }
            return slice;
          }
          function isFirstCharacter() {
            return i5 === 2;
          }
          return [next, isFirstCharacter];
        }
        function hyphenateWord(text, loweredText, levelsTable, patternTrie) {
          var levels = new Array(text.length + 1), loweredText = ("." + loweredText + ".").split(""), wordSlice, letter, triePtr, trieNode, patternLevelsIndex, patternLevels, patternEntityIndex = -1, slicer, nextSlice, isFirstCharacter, nextLetter;
          for (var i5 = levels.length; i5--; ) levels[i5] = 0;
          slicer = createStringSlicer(loweredText);
          nextSlice = slicer[0];
          isFirstCharacter = slicer[1];
          while (wordSlice = nextSlice()) {
            patternEntityIndex++;
            if (isFirstCharacter()) {
              patternEntityIndex--;
            }
            triePtr = patternTrie;
            nextLetter = createCharIterator(wordSlice);
            while (letter = nextLetter()) {
              if ((trieNode = triePtr[letter]) === void 0) {
                break;
              }
              triePtr = {};
              patternLevelsIndex = -1;
              switch (Object.prototype.toString.call(trieNode)) {
                case "[object Array]":
                  triePtr = trieNode[0];
                  patternLevelsIndex = trieNode[1];
                  break;
                case "[object Object]":
                  triePtr = trieNode;
                  break;
                case "[object Number]":
                  patternLevelsIndex = trieNode;
                  break;
              }
              if (patternLevelsIndex < 0) {
                continue;
              }
              patternLevels = levelsTable[patternLevelsIndex];
              for (var k2 = 0; k2 < patternLevels.length; k2++)
                levels[patternEntityIndex + k2] = Math.max(
                  patternLevels[k2],
                  levels[patternEntityIndex + k2]
                );
            }
          }
          levels[0] = levels[1] = levels[levels.length - 1] = levels[levels.length - 2] = 0;
          return levelsToMarkers(levels);
        }
        function start(text, levelsTable, patterns, cache, markersDict, hyphenChar, skipHTML, minWordLength, isAsync) {
          function done() {
            resolveNewText(newText);
          }
          var newText = "", fragments, readText = createTextReader(
            createHyphenationVerifier(
              (skipHTML ? [createHTMLVerifier()] : []).concat(
                createHyphenCharVerifier(hyphenChar)
              ),
              minWordLength
            )
          ), resolveNewText = function() {
          };
          function nextTick() {
            var loopStart = /* @__PURE__ */ new Date();
            while ((!isAsync || /* @__PURE__ */ new Date() - loopStart < 10) && (fragments = readText(text))) {
              if (fragments[1]) {
                var cacheKey = fragments[1].length ? "~" + fragments[1] : "";
                if (!Object.prototype.hasOwnProperty.call(cache, cacheKey)) {
                  var loweredWord = fragments[1].toLocaleLowerCase();
                  if (!Object.prototype.hasOwnProperty.call(markersDict, loweredWord))
                    markersDict[loweredWord] = hyphenateWord(
                      fragments[1],
                      loweredWord,
                      levelsTable,
                      patterns
                    );
                  cache[cacheKey] = insertChar(
                    fragments[1],
                    hyphenChar,
                    markersDict[loweredWord]
                  );
                }
                fragments[1] = cache[cacheKey];
              }
              newText += fragments[0] + fragments[1];
            }
            if (!fragments) {
              done();
            } else {
              setTimeout(nextTick);
            }
          }
          if (isAsync) {
            setTimeout(nextTick);
            return new Promise(function(resolve) {
              resolveNewText = resolve;
            });
          } else {
            nextTick();
            return newText;
          }
        }
        var SETTING_DEFAULT_ASYNC = false;
        var SETTING_DEFAULT_EXCEPTIONS = [];
        var SETTING_DEFAULT_HTML = true;
        var SETTING_DEFAULT_HYPH_CHAR = "\xAD";
        var SETTING_DEFAULT_MIN_WORD_LENGTH = 5;
        var SETTING_NAME_ASYNC = "async";
        var SETTING_NAME_EXCEPTIONS = "exceptions";
        var SETTING_NAME_HTML = "html";
        var SETTING_NAME_HYPH_CHAR = "hyphenChar";
        var SETTING_NAME_MIN_WORD_LENGTH = "minWordLength";
        var _global = typeof global === "object" ? global : typeof window === "object" ? window : typeof self === "object" ? self : false ? void 0 : {};
        function extend(target, source) {
          target = target || {};
          for (var key in source) {
            target[key] = source[key];
          }
          return target;
        }
        function validateArray(value) {
          return value instanceof Array;
        }
        function keyOrDefault(object, key, defaultValue, test) {
          if (key in object && (test ? test(object[key]) : true)) {
            return object[key];
          }
          return defaultValue;
        }
        function exceptionsFromMarkers(markers, hyphenChar) {
          var exceptions = {};
          for (var word in markers) {
            exceptions["~" + word] = insertChar(word, hyphenChar, markers[word]);
          }
          return exceptions;
        }
        function exceptionsFromDefinition(exceptionsList, hyphenChar) {
          return exceptionsList.reduce(function(exceptions, exception) {
            exceptions["~" + exception.replace(/\-/g, "")] = exception.replace(
              /\-/g,
              hyphenChar
            );
            return exceptions;
          }, {});
        }
        function createHyphenator(patternsDefinition, options) {
          options = options || {};
          var asyncMode = keyOrDefault(
            options,
            SETTING_NAME_ASYNC,
            SETTING_DEFAULT_ASYNC
          ), caches = {}, markersDict = {}, exceptions = {}, hyphenChar = keyOrDefault(
            options,
            SETTING_NAME_HYPH_CHAR,
            SETTING_DEFAULT_HYPH_CHAR
          ), levelsTable = patternsDefinition[0], patterns = patternsDefinition[1], minWordLength = keyOrDefault(
            options,
            SETTING_NAME_MIN_WORD_LENGTH,
            SETTING_DEFAULT_MIN_WORD_LENGTH
          ) >> 0, skipHTML = keyOrDefault(options, SETTING_NAME_HTML, SETTING_DEFAULT_HTML), userExceptions = keyOrDefault(
            options,
            SETTING_NAME_EXCEPTIONS,
            SETTING_DEFAULT_EXCEPTIONS,
            validateArray
          );
          var cacheKey = hyphenChar + minWordLength;
          exceptions[cacheKey] = {};
          if (patternsDefinition[2]) {
            exceptions[cacheKey] = exceptionsFromMarkers(
              patternsDefinition[2],
              hyphenChar
            );
            markersDict = patternsDefinition[2];
          }
          if (userExceptions && userExceptions.length) {
            exceptions[cacheKey] = extend(
              exceptions[cacheKey],
              exceptionsFromDefinition(userExceptions, hyphenChar)
            );
            markersDict = extend(
              markersDict,
              markersFromExceptionsDefinition(userExceptions)
            );
          }
          caches[cacheKey] = extend({}, exceptions[cacheKey]);
          if (asyncMode && !("Promise" in _global)) {
            throw new Error(
              "Failed to create hyphenator: Could not find global Promise object, needed for hyphenator to work in async mode"
            );
          }
          return function(text, options2) {
            options2 = options2 || {};
            var localHyphenChar = keyOrDefault(
              options2,
              SETTING_NAME_HYPH_CHAR,
              hyphenChar
            ), localMinWordLength = keyOrDefault(options2, SETTING_NAME_MIN_WORD_LENGTH, minWordLength) >> 0, localUserExceptions = keyOrDefault(
              options2,
              SETTING_NAME_EXCEPTIONS,
              SETTING_DEFAULT_EXCEPTIONS,
              validateArray
            ), cacheKey2 = localHyphenChar + localMinWordLength;
            if (!exceptions[cacheKey2] && patternsDefinition[2]) {
              exceptions[cacheKey2] = exceptionsFromMarkers(
                patternsDefinition[2],
                localHyphenChar
              );
              caches[cacheKey2] = extend(caches[cacheKey2], exceptions[cacheKey2]);
            }
            if (localUserExceptions && localUserExceptions.length) {
              exceptions[cacheKey2] = extend(
                exceptions[cacheKey2],
                exceptionsFromDefinition(localUserExceptions, localHyphenChar)
              );
              markersDict = extend(
                markersDict,
                markersFromExceptionsDefinition(localUserExceptions)
              );
              caches[cacheKey2] = extend(caches[cacheKey2], exceptions[cacheKey2]);
            }
            return start(
              text,
              levelsTable,
              patterns,
              caches[cacheKey2],
              markersDict,
              localHyphenChar,
              skipHTML,
              localMinWordLength,
              asyncMode
            );
          };
        }
        return createHyphenator;
      });
    }
  });

  // node_modules/hyphen/export-contract.js
  var require_export_contract = __commonJS({
    "node_modules/hyphen/export-contract.js"(exports, module) {
      var createHyphenator = require_hyphen();
      module.exports = function(patterns) {
        return {
          hyphenate: createHyphenator(patterns, { async: true }),
          hyphenateHTML: createHyphenator(patterns, { async: true, html: true }),
          hyphenateHTMLSync: createHyphenator(patterns, { html: true }),
          hyphenateSync: createHyphenator(patterns),
          patterns
        };
      };
    }
  });

  // node_modules/hyphen/patterns/fr.js
  var require_fr = __commonJS({
    "node_modules/hyphen/patterns/fr.js"(exports, module) {
      (function(root, exports2) {
        if (typeof define === "function" && define.amd) {
          define([], function() {
            return exports2;
          });
        } else if (typeof module === "object" && module.exports) {
          module.exports = exports2;
        } else {
          root.hyphenationPatternsFr = exports2;
        }
      })(exports, [
        [
          [2, 2],
          [0, 4],
          [0, 0, 4],
          [0, 0, 2],
          [0, 0, 3],
          [0, 0, 0, 3],
          [0, 1, 2],
          [0, 0, 3, 4],
          [0, 0, 0, 3, 4],
          [1],
          [0, 2],
          [0, 2, 1],
          [0, 0, 0, 0, 0, 1, 2],
          [0, 0, 0, 0, 0, 0, 1, 2],
          [0, 0, 0, 0, 3, 4],
          [1, 2],
          [0, 2, 2],
          [0, 0, 0, 0, 1, 2],
          [0, 0, 0, 0, 2],
          [0, 0, 0, 0, 0, 2],
          [0, 0, 0, 2, 3],
          [0, 0, 0, 0, 2, 3],
          [0, 0, 0, 2],
          [0, 2, 3],
          [0, 0, 0, 2, 0, 3],
          [4],
          [2],
          [0, 0, 1, 2],
          [0, 0, 1],
          [0, 0, 0, 1, 2],
          [0, 0, 2, 1, 2],
          [0, 0, 3, 0, 3, 2],
          [0, 3],
          [0, 0, 0, 0, 0, 0, 3],
          [0, 0, 0, 0, 3],
          [0, 0, 0, 0, 0, 0, 0, 0, 3],
          [0, 0, 0, 0, 0, 0, 0, 4],
          [0, 0, 0, 0, 0, 4],
          [0, 0, 0, 2, 0, 0, 3],
          [0, 0, 0, 0, 2, 3, 2],
          [0, 0, 2, 1],
          [2, 0, 3],
          [0, 0, 0, 4],
          [0, 0, 0, 0, 4],
          [0, 0, 2, 3],
          [0, 0, 0, 0, 0, 3],
          [0, 0, 3, 2, 3],
          [0, 0, 3, 2],
          [3, 2],
          [0, 2, 1, 2],
          [0, 0, 0, 2, 1, 2],
          [0, 0, 0, 0, 0, 1],
          [0, 0, 0, 0, 0, 0, 0, 3],
          [0, 0, 0, 0, 1],
          [0, 0, 0, 0, 0, 0, 2],
          [0, 0, 0, 0, 4, 1],
          [0, 1],
          [0, 0, 0, 0, 0, 5],
          [0, 0, 0, 0, 0, 0, 4],
          [0, 0, 0, 0, 0, 4, 3],
          [0, 0, 0, 0, 0, 0, 0, 2],
          [0, 0, 0, 0, 4, 3],
          [0, 0, 0, 0, 0, 0, 0, 0, 2],
          [0, 0, 0, 0, 2, 1, 2],
          [0, 3, 2],
          [0, 0, 0, 0, 0, 2, 3],
          [0, 0, 0, 1],
          [0, 0, 1, 2, 2],
          [0, 0, 0, 0, 0, 0, 3, 2],
          [3, 0, 2],
          [0, 0, 0, 2, 1],
          [0, 0, 0, 0, 3, 2],
          [0, 0, 4, 5],
          [2, 3],
          [0, 0, 0, 0, 0, 3, 2]
        ],
        {
          "'": [
            {
              a: [
                {
                  b: { r: { \u00E9: { a: 5 } } },
                  e: { s: { c: { h: 8 } } },
                  l: { c: { o: { o: { l: 10 } } } },
                  m: { i: { n: { o: { a: { c: 13 } } } } },
                  n: {
                    a: { s: { t: { r: 14 } } },
                    e: { s: { t: { h: { \u00E9: { s: { i: 16 } } } } } },
                    t: {
                      i: { a: 12, e: [{ n: { n: { e: 19 } } }, 12], \u00E9: 12, s: 12 }
                    }
                  },
                  p: { o: { s: { t: { a: 21 } } } },
                  s: { t: { a: 22 } },
                  r: {
                    g: { e: { n: { t: { ".": 5 } } } },
                    p: { e: { n: { t: { ".": 5 } } } }
                  },
                  g: { n: { a: { t: 44 } } }
                },
                2
              ],
              \u00E2: 2,
              e: [{ n: { a: 29, o: 29 }, u: { r: { a: 50 } } }, 2],
              \u00EA: 2,
              \u00E9: 2,
              \u00E8: 2,
              i: [
                {
                  g: { n: { \u00E9: 44, i: 44 } },
                  n: {
                    f: { o: { r: { m: { a: { t: 10 } } } } },
                    a: [{ n: { i: { t: 20 } }, u: { g: { u: { r: 22 } } } }, 29],
                    e: [
                      {
                        f: { f: { a: { b: 22 } } },
                        p: { t: 22 },
                        r: 22,
                        x: { o: { r: { a: 22 } } }
                      },
                      29
                    ],
                    \u00E9: [
                      {
                        l: { u: { c: { t: { a: 20 } } } },
                        n: { a: { r: { r: { a: 20 } } } }
                      },
                      29
                    ],
                    i: [{ m: { i: { t: { i: 20 } } }, q: 20, t: 20 }, 29],
                    o: [{ c: { u: { l: 20 } }, n: { d: 22 } }, 29],
                    s: { t: { a: { b: 29 } } },
                    t: {
                      e: {
                        r: [{ a: 60, e: 60, \u00E9: 60, i: 60, o: 60, u: 60, s: 60 }, 59]
                      }
                    },
                    u: [{ i: { t: 22 }, l: 20 }, 29]
                  }
                },
                2
              ],
              o: [
                {
                  n: { g: { u: { e: { n: { t: { ".": 5 } } } } } },
                  c: { t: { e: { t: 10 } } },
                  u: { a: { o: { u: 53 } } },
                  v: { i: { s: { c: 17 } } }
                },
                2
              ],
              \u00EE: 2,
              \u00F4: 2,
              u: 2,
              \u00FB: 2,
              y: 2
            },
            0
          ],
          ".": {
            a: [
              {
                b: { r: { \u00E9: { a: 4 } } },
                e: { s: { c: { h: 7 } } },
                m: { i: { n: { o: { a: { c: 12 } } } } },
                n: {
                  a: { s: { t: { r: 8 } } },
                  t: { i: { a: 17, e: [{ n: { n: { e: 18 } } }, 17], \u00E9: 17, s: 17 } }
                },
                p: { o: { s: { t: { a: 20 } } } },
                s: { t: { a: 3 } },
                r: {
                  d: { e: { n: { t: { ".": 4 } } } },
                  g: { e: { n: { t: { ".": 4 } } } },
                  p: { e: { n: { t: { ".": 4 } } } }
                },
                g: { n: { a: { t: 23 } } }
              },
              1
            ],
            \u00E2: 1,
            b: {
              a: { i: { s: { e: { m: { a: { i: { n: 24 } } } } } } },
              i: { a: { c: 27, t: 27, u: 28 }, o: { a: 29 }, s: { a: 30 }, u: 27 }
            },
            c: {
              h: [
                {
                  \u00E8: {
                    v: {
                      r: { e: { f: { e: { u: { i: { l: { l: { e: 38 } } } } } } } }
                    }
                  }
                },
                2
              ],
              i: { s: { a: { l: { p: 40 } } } },
              o: {
                n: [
                  {
                    s: 43,
                    t: {
                      r: {
                        e: { s: { c: 13 }, m: { a: { \u00EE: { t: { r: { e: 33 } } } } } }
                      }
                    }
                  },
                  42
                ],
                o: [{ l: { i: { e: 44 } } }, 27],
                m: { m: { e: { n: { t: { ".": 5 } } } } }
              },
              u: { l: 42 }
            },
            d: {
              a: { c: { r: { y: { o: { a: 13 } } } } },
              \u00E9: {
                a: 27,
                i: { o: 28 },
                o: 27,
                s: [
                  {
                    a: {
                      c: { r: 46 },
                      m: 20,
                      t: { e: { l: { l: 46 } } },
                      s: { t: { r: 47 } }
                    },
                    c: 47,
                    \u00E9: [{ g: { r: 46 } }, 30],
                    e: { n: { s: { i: { b: 47 } } }, r: { t: 47 }, x: { u: 47 } },
                    i: [
                      {
                        d: 46,
                        g: { n: 46 },
                        l: { i: 46 },
                        n: { e: { n: 46 }, v: { o: 47 } },
                        r: 46,
                        s: { t: 47 }
                      },
                      30
                    ],
                    o: {
                      d: { \u00E9: 46 },
                      l: 46,
                      p: { i: { l: 46 } },
                      r: { m: 47, p: 47 },
                      u: { f: { r: 47 } }
                    },
                    \u0153: 40,
                    p: 47,
                    t: 47,
                    u: { n: 30 }
                  },
                  3
                ]
              },
              i: {
                a: {
                  c: { \u00E9: 27, i: { d: 27 } },
                  l: { d: 28 },
                  m: { i: 27 },
                  t: { o: { m: 27 } }
                },
                e: { n: 27 },
                s: { h: 44 }
              },
              y: { s: [{ a: 30, i: 30, o: 30, u: 30 }, 44] },
              o: { l: { e: { n: { t: { ".": 4 } } } } }
            },
            e: [{ n: { a: 27, o: 27 }, u: { r: { a: 30 } } }, 1],
            \u00EA: 1,
            \u00E9: [{ m: { i: { n: { e: { n: { t: { ".": 5 } } } } } } }, 1],
            \u00E8: 1,
            i: [
              {
                g: { n: { \u00E9: 23, i: 23 } },
                n: {
                  a: [{ n: { i: { t: 44 } }, u: { g: { u: { r: 3 } } } }, 27],
                  e: [
                    {
                      f: { f: { a: { b: 3 } } },
                      p: { t: 3 },
                      r: 3,
                      x: { o: { r: { a: 3 } } }
                    },
                    27
                  ],
                  \u00E9: [
                    {
                      l: { u: { c: { t: { a: 44 } } } },
                      n: { a: { r: { r: { a: 44 } } } }
                    },
                    27
                  ],
                  i: [{ m: { i: { t: { i: 44 } } }, q: 44, t: 44 }, 27],
                  o: [{ c: { u: { l: 44 } }, n: { d: 3 } }, 27],
                  s: { t: { a: { b: 27 } } },
                  t: {
                    e: {
                      r: [{ a: 54, e: 54, \u00E9: 54, i: 54, o: 54, u: 54, s: 54 }, 61]
                    }
                  },
                  u: [{ i: { t: 3 }, l: 44 }, 27]
                }
              },
              1
            ],
            m: {
              a: {
                g: {
                  n: {
                    i: {
                      c: { i: { d: { e: 44 } } },
                      f: { i: { c: { a: { t: 44 } } } }
                    },
                    u: { m: 44 }
                  }
                },
                c: { k: 44, r: { o: { s: { c: 12 } } } },
                l: {
                  a: {
                    d: { r: { e: { s: 30 }, o: 30 } },
                    i: { s: { \u00E9: 40 } },
                    p: 40,
                    v: 30
                  },
                  e: { n: 40 },
                  i: { n: { t: 40 } },
                  o: { c: 40, d: 30 }
                },
                r: { x: 40 }
              },
              \u00E9: {
                g: { o: { h: 40 } },
                s: { a: [{ n: 4 }, 3], e: { s: 40 }, i: 40, u: { s: 30 } },
                t: { a: { s: { t: { a: 17 } } } }
              },
              i: { l: { l: { i: { a: { m: 51 } } } } },
              o: {
                n: {
                  o: {
                    a: 17,
                    e: 17,
                    \u00E9: 17,
                    i: 17,
                    \u00EF: { d: { \u00E9: 17 } },
                    o: 17,
                    u: 17,
                    s: 17
                  }
                }
              }
            },
            p: {
              r: {
                o: {
                  g: { n: { a: { t: { h: 20 } } } },
                  \u00E9: 29,
                  s: { c: { \u00E9: 29 } },
                  u: { d: { h: 71 } }
                },
                \u00E9: {
                  a: [{ l: { a: 20 }, u: 22 }, 29],
                  \u00E9: 29,
                  e: 29,
                  i: 29,
                  o: 29,
                  u: 29,
                  s: 29
                }
              },
              a: {
                n: {
                  a: { f: 30, m: { \u00E9: 30 }, r: { a: 30 } },
                  i: { s: 40 },
                  o: { p: { h: 30, t: 40 } }
                },
                r: {
                  a: { c: { h: { e: 30, \u00E8: 30 } }, s: 17 },
                  h: { \u00E9: 44 },
                  e: { n: { t: { ".": 4 } } }
                },
                t: { e: { n: { t: { ".": 4 } } } }
              },
              e: {
                n: { t: { a: 22 } },
                r: [{ a: 29, e: 29, \u00E9: 29, i: 29, o: 29, u: 29 }, 2]
              },
              \u00E9: {
                r: { i: { o: { s: 53 }, s: [{ s: 21, t: { a: 21 } }, 17], u: 17 } }
              },
              h: [{ a: { l: { a: { n: { s: { t: 68 } } } } } }, 2],
              l: { u: { r: { i: { a: 51 } } } },
              o: {
                n: { t: { e: { t: 22 } } },
                s: { t: { h: 20, i: { n: 70 }, o: 50, r: 20, s: 17 } }
              },
              s: { y: { c: { h: { o: { a: { n: 13 } } } } } },
              u: { d: { d: { l: 29 } } }
            },
            s: {
              t: { a: { g: { n: 20 } }, i: { l: { l: 34 } } },
              y: { n: { g: { n: { a: { t: { h: 20 } } } } } },
              a: { r: { m: { e: { n: { t: { ".": 5 } } } } } },
              e: { r: { m: { e: { n: { t: { ".": 5 } } } } }, u: { l: { e: 22 } } },
              c: { h: 42 },
              h: 2,
              u: {
                b: {
                  a: [{ l: { t: 47 } }, 30],
                  \u00E9: [{ r: 46 }, 30],
                  i: { n: 40 },
                  l: { i: { m: { i: { n: 44 } }, n: 44 }, u: 44 },
                  u: { r: 40 }
                },
                r: {
                  a: [{ t: 46 }, 30],
                  e: [{ a: { u: 47 }, l: { l: 47 }, t: 47 }, 30],
                  \u00E9: 30,
                  h: 44,
                  i: { m: 30, n: { f: 40, t: 40 } },
                  o: { f: 40, x: 40 }
                }
              },
              o: { u: { v: { e: { n: { t: { ".": 5 } } } } } }
            },
            o: [
              {
                n: { g: { u: { e: { n: { t: { ".": 4 } } } } } },
                u: { a: { o: { u: 66 } } },
                v: { i: { s: { c: 29 } } }
              },
              1
            ],
            \u00EE: 1,
            k: { h: 2 },
            t: {
              a: { l: { e: { n: { t: { ".": 4 } } } } },
              h: 2,
              r: { i: { a: { c: 29, n: 29, t: 29 }, o: { n: 29 } } }
            },
            g: { e: { m: { m: { e: { n: { t: { ".": 22 } } } } } } },
            n: { o: { n: { o: { b: { s: 40 } } } } },
            \u00F4: 1,
            r: {
              \u00E9: {
                a: [{ l: { e: 44, i: { s: 44, t: 44 } }, u: { x: 3 } }, 27],
                \u00E9: 27,
                e: [{ l: 3, r: 3 }, 27],
                \u00E8: { r: 3 },
                i: [{ f: { i: 44 } }, 27],
                o: 27,
                u: [{ s: { s: 3 } }, 22],
                t: { r: { o: { a: 12 } } }
              },
              e: {
                s: [
                  {
                    c: {
                      a: { p: 44 },
                      i: { s: { i: 44, o: 44 } },
                      o: { u: 44 },
                      r: { i: 44 }
                    },
                    p: {
                      e: { c: { t: 44 } },
                      i: { r: 44 },
                      l: { e: { n: { d: 44 } } },
                      o: { n: { s: 44 } }
                    },
                    q: { u: { i: { l: 44 } } },
                    s: [{ e: { n: { t: { ".": 5 } } } }, 44],
                    t: [
                      {
                        a: { b: 7, g: 7, n: { d: 7 }, t: 7 },
                        \u00E9: { n: 7, r: 7 },
                        i: { m: 7, p: 7 },
                        o: { c: 7, p: 7 },
                        r: [{ e: { i: { n: 72 } }, i: { c: { t: 72 }, n: 72 } }, 7],
                        u: 7,
                        y: 7
                      },
                      44
                    ]
                  },
                  27
                ]
              }
            },
            l: { a: { t: { e: { n: { t: { ".": 4 } } } } } },
            u: 1,
            \u00FB: 1,
            y: 1
          },
          a: {
            b: {
              h: 3,
              \u00EE: { m: { e: { n: { t: { ".": 22 } } } } },
              s: {
                t: { i: { n: { e: { n: { t: { ".": 45 } } } } } },
                e: { n: { t: { ".": 4 } } }
              }
            },
            d: { h: 3 },
            \u00E8: { d: { r: { e: 6 } } },
            l: { c: { o: { o: { l: 9 } } }, a: { l: { g: { i: 11 } } } },
            n: {
              e: { s: { t: { h: { \u00E9: { s: { i: 15 } } } } } },
              i: { m: { e: { n: { t: { ".": 22 } } } } },
              t: { i: { f: { e: { r: { m: { e: { n: { t: { ".": 52 } } } } } } } } }
            },
            p: {
              o: { s: { t: { r: 20 } } },
              p: { a: { r: { e: { n: { t: { ".": 34 } } } } } }
            },
            r: {
              c: { h: { i: { \u00E9: { p: { i: { s: 12 } } } } } },
              m: { i: { l: { l: 57 } }, e: { n: { t: { ".": 3 } } } }
            },
            s: { t: { r: { o: 23 } }, m: { e: { n: { t: { ".": 3 } } } } },
            c: {
              c: { e: { n: { t: { ".": 4 } } } },
              q: { u: { i: { e: { s: { c: { e: { n: { t: { ".": 36 } } } } } } } } }
            },
            g: { n: { o: { s: 23 } } },
            v: { i: { l: { l: 43 } } },
            m: { a: { l: { g: { a: { m: { e: { n: { t: { ".": 54 } } } } } } } } },
            i: { m: { e: { n: { t: { ".": 3 } } } } },
            u: { m: { e: { n: { t: { ".": 3 } } } } }
          },
          b: {
            a: 9,
            \u00E2: 9,
            e: [{ ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }, 9],
            \u00E9: 9,
            \u00E8: 9,
            \u00EA: 9,
            i: 9,
            \u00EE: 9,
            l: [{ e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } } }, 15],
            o: [
              {
                u: { t: { i: { l: { l: 33 } } }, m: { e: { n: { t: { ".": 22 } } } } }
              },
              9
            ],
            \u00F4: 9,
            r: [
              {
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } },
                u: { m: { e: { n: { t: { ".": 22 } } } } }
              },
              15
            ],
            u: 9,
            \u00FB: 9,
            y: 9
          },
          \u00E7: 9,
          c: {
            a: [
              {
                o: { u: { t: 31 } },
                p: { i: { l: { l: 45 } } },
                r: { \u00EA: { m: { e: { n: { t: { ".": 18 } } } } } }
              },
              9
            ],
            \u00E2: 9,
            e: [{ ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }, 9],
            \u00E9: 9,
            \u00E8: 9,
            \u00EA: 9,
            h: [
              {
                ".": 25,
                b: 26,
                e: {
                  ".": 25,
                  s: { ".": 25 },
                  n: { t: { ".": 26 } },
                  v: { i: { l: { l: 58 } } }
                },
                g: 26,
                l: [
                  {
                    e: { ".": 25, s: { ".": 25 } },
                    o: { r: { a: { c: 39 }, \u00E9: { t: 39 } } }
                  },
                  3
                ],
                m: 26,
                n: 26,
                p: 26,
                r: [
                  {
                    e: { ".": 25, s: { ".": 25 } },
                    o: { m: { e: { n: { t: { ".": 18 } } } } }
                  },
                  3
                ],
                s: 26,
                t: 26,
                w: 26,
                i: { e: { n: { d: { e: { n: { t: { ".": 45 } } } } } } }
              },
              15
            ],
            i: [{ l: { l: 5 } }, 9],
            \u00EE: 9,
            k: [
              {
                ".": 25,
                b: 26,
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } },
                f: 26,
                g: 26,
                h: 41,
                p: 26,
                s: 26,
                t: 26
              },
              15
            ],
            l: [
              {
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } },
                a: { m: { e: { n: { t: { ".": 22 } } } } }
              },
              15
            ],
            o: [
              {
                a: {
                  c: { c: 28, q: 28 },
                  d: 27,
                  p: 28,
                  r: 28,
                  s: { s: { o: { c: 28 }, u: { r: 28 } } },
                  u: 28,
                  x: 28
                },
                \u00E9: 27,
                e: { f: 28, n: 28, x: 28 },
                n: {
                  u: { r: { b: 3 } },
                  f: { i: { d: { e: { n: { t: { ".": 45 } } } } } },
                  t: {
                    i: {
                      n: {
                        g: { e: { n: { t: { ".": 33 } } } },
                        e: { n: { t: { ".": 45 } } }
                      }
                    }
                  },
                  n: { i: { v: { e: { n: { t: { ".": 45 } } } } } }
                },
                g: { n: { i: { t: { i: 44 } } } },
                r: { p: { u: { l: { e: { n: { t: { ".": 45 } } } } } } },
                m: { p: { \u00E9: { t: { e: { n: { t: { ".": 45 } } } } } } }
              },
              9
            ],
            \u00F4: 9,
            \u0153: 9,
            r: [{ e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } } }, 15],
            u: [{ r: { r: { e: { n: { t: { ".": 5 } } } } } }, 9],
            \u00FB: 9,
            y: [{ r: { i: { l: { l: 45 } } } }, 9],
            c: { i: { d: { e: { n: { t: { ".": 5 } } } } } }
          },
          j: [
            {
              a: { c: { e: { n: { t: { ".": 4 } } } } },
              k: 26,
              e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }
            },
            9
          ],
          \u00E9: {
            c: {
              e: { n: { t: { ".": 32 } } },
              i: { m: { e: { n: { t: { ".": 22 } } } } },
              u: { m: { e: { n: { t: { ".": 22 } } } } }
            },
            d: {
              e: { n: { t: { ".": 32 } } },
              h: { i: 3 },
              r: { i: { e: 15, q: { u: { e: 15 } } } }
            },
            l: {
              e: { c: { t: { r: 15 } } },
              \u00E9: { m: { e: { n: { t: 15 } } } },
              i: { m: { e: { n: { t: { ".": 22 } } } } },
              o: { q: { u: { e: { n: { t: { ".": 5 } } } } } }
            },
            n: { e: { r: { g: 15 } }, i: { t: { e: { n: { t: { ".": 5 } } } } } },
            p: { i: { s: { c: { o: { p: [{ e: 8 }, 20] } } } } },
            m: { i: { l: { l: 43 } } },
            q: {
              u: {
                i: {
                  v: { a: { l: { e: { n: { t: { ".": 58 } } } } } },
                  p: { o: { t: { e: { n: { t: { ".": 33 } } } } } }
                },
                e: { n: { t: { ".": 32 } } }
              }
            },
            r: { e: { n: { t: { ".": 32 } } } }
          },
          m: {
            u: [
              { n: { i: { f: { i: { c: { e: { n: { t: { ".": 33 } } } } } } } } },
              9
            ],
            i: [
              {
                l: { l: [{ e: { t: 42 } }, 5] },
                m: { e: { n: { t: { ".": 3 } } } },
                t: { t: { e: { n: { t: { ".": 5 } } } } }
              },
              9
            ],
            o: [
              {
                n: {
                  o: { v: { a: { l: { e: { n: { t: { ".": 33 } } } } } } },
                  t: { r: { \u00E9: { a: { l: 20 } } } }
                },
                y: { e: { n: { \u00E2: { g: 63 } } } }
              },
              9
            ],
            a: 9,
            \u00E2: 9,
            e: [{ ".": 25, s: { ".": 25 } }, 9],
            \u00E9: [{ c: { o: { n: { t: { e: { n: { t: { ".": 45 } } } } } } } }, 9],
            \u00E8: 9,
            \u00EA: 9,
            \u00EE: 9,
            n: { \u00E9: { m: { o: 15 }, s: { i: 15 } }, \u00E8: { s: 15 } },
            \u00F4: 9,
            \u0153: 9,
            s: 6,
            \u00FB: 9,
            y: 9
          },
          r: {
            \u00E9: [
              {
                t: { i: { c: { e: { n: { t: { ".": 34 } } } } } },
                g: { e: { n: { t: { ".": 4 } } } },
                s: { u: { r: { g: { e: { n: { t: { ".": 45 } } } } } } },
                m: { a: { n: { e: { n: { t: { ".": 34 } } } } } }
              },
              9
            ],
            i: [
              {
                n: { g: { e: { n: { t: { ".": 5 } } } } },
                m: { e: { n: { t: { ".": 3 } } } }
              },
              9
            ],
            c: { i: { l: { l: 43 } } },
            m: { i: { l: { l: 43 } } },
            e: [
              {
                l: {
                  e: { n: { t: { ".": 4 } } },
                  i: { m: { e: { n: { t: { ".": 18 } } } } }
                },
                p: { e: { n: { t: { ".": 4 } } } },
                ".": 25,
                s: { ".": 25 },
                n: { t: { ".": 26 } }
              },
              9
            ],
            u: [{ l: { e: { n: { t: { ".": 4 } } } } }, 9],
            a: [
              {
                m: { e: { n: { t: { ".": 3 } } } },
                i: { m: { e: { n: { t: { ".": 5 } } } } },
                d: { i: { o: { a: 12 } } }
              },
              9
            ],
            y: [{ t: { h: { m: { e: { n: { t: { ".": 18 } } } } } } }, 9],
            \u00E2: 9,
            \u00E8: 9,
            \u00EA: 9,
            h: [
              { e: { ".": 25, s: { ".": 25 }, u: { r: 73 } }, y: { d: { r: 73 } } },
              15
            ],
            \u00EE: 9,
            o: 9,
            \u00F4: 9,
            \u00FB: 9
          },
          p: {
            r: [
              {
                i: {
                  v: {
                    a: {
                      t: {
                        d: {
                          o: {
                            c: { e: { n: { t: { ".": 35 } } } },
                            z: { e: { n: { t: { ".": 35 } } } }
                          }
                        }
                      }
                    }
                  }
                },
                u: { d: { e: { n: { t: { ".": 5 } } } } },
                \u00E9: {
                  \u00E9: { m: { i: { n: { e: { n: { t: { ".": 33 } } } } } } },
                  s: { e: { n: { t: { ".": 5 } } } }
                },
                o: {
                  \u00E9: { m: { i: { n: { e: { n: { t: { ".": 33 } } } } } } },
                  s: { t: { a: { t: 20 } } }
                },
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }
              },
              15
            ],
            u: [
              {
                g: { n: { a: { b: { l: { e: 44 } }, c: 44 } } },
                p: { i: { l: { l: 45 } } },
                s: { i: { l: { l: 45 } } }
              },
              9
            ],
            a: [
              {
                p: { i: { l: { l: { a: 45, e: 45, i: 45, o: { m: 45 } } } } },
                l: { \u00E9: { o: { \u00E9: 12 } } }
              },
              9
            ],
            i: [{ r: { i: { l: { l: 45 } } } }, 9],
            o: [
              {
                l: {
                  y: {
                    v: { a: { l: { e: { n: { t: { ".": 33 } } } } } },
                    a: 17,
                    e: 17,
                    \u00E9: 17,
                    \u00E8: 17,
                    i: 17,
                    o: 17,
                    s: 17,
                    u: 17
                  }
                },
                a: { s: { t: { r: { e: 28 } } } }
              },
              9
            ],
            l: [
              {
                u: { m: { e: { n: { t: { ".": 22 } } } } },
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }
              },
              15
            ],
            e: [
              {
                r: {
                  m: { a: { n: { e: { n: { t: { ".": 45 } } } } } },
                  t: { i: { n: { e: { n: { t: { ".": 45 } } } } } },
                  h: 5
                },
                ".": 25,
                s: { ".": 25 },
                n: { t: { ".": 26 } }
              },
              9
            ],
            \u00E2: 9,
            \u00E9: [{ n: { u: { l: 3 } }, r: { \u00E9: { q: 67 } } }, 9],
            \u00E8: 9,
            \u00EA: 9,
            h: [
              {
                ".": 25,
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } },
                l: [{ e: { ".": 25, s: { ".": 25 } } }, 3],
                n: 26,
                o: { t: { o: { s: 12 } } },
                r: [{ e: { ".": 25, s: { ".": 25 } } }, 3],
                s: 26,
                t: [{ a: { l: { \u00E9: 69 } }, i: { s: 69 } }, 26]
              },
              15
            ],
            \u00EE: 9,
            n: { \u00E9: 15, e: { u: 15 } },
            \u00F4: 9,
            s: { y: { c: { h: 15 } } },
            t: { \u00E8: { r: 15 }, \u00E9: { r: 15 } },
            \u00FB: 9,
            y: 9
          },
          i: {
            n: {
              n: { o: { c: { e: { n: { t: { ".": 34 } } } } } },
              c: { i: { d: { e: { n: { t: { ".": 34 } } } } } },
              d: {
                i: { g: { e: { n: { t: { ".": 34 } } } } },
                u: { l: { g: { e: { n: { t: { ".": 45 } } } } } },
                o: { l: { e: { n: { t: { ".": 34 } } } } }
              },
              t: {
                e: { l: { l: { i: { g: { e: { n: { t: { ".": 52 } } } } } } } },
                i: { m: { e: { n: { t: { ".": 18 } } } } }
              },
              s: {
                t: { i: { l: { l: 33 } } },
                o: { l: { e: { n: { t: { ".": 34 } } } } }
              },
              f: { o: { r: { m: { a: { t: 9 } } } } }
            },
            s: {
              c: { e: { n: { t: { ".": 4 } } }, h: { \u00E9: 23, i: { a: 23, o: 23 } } },
              t: { a: { t: 6 } }
            },
            m: {
              m: {
                i: {
                  s: { c: { e: { n: { t: { ".": 37 } } } } },
                  n: { e: { n: { t: { ".": 34 } } } }
                },
                a: { n: { e: { n: { t: { ".": 34 } } } } }
              },
              p: {
                u: { d: { e: { n: { t: { ".": 34 } } } } },
                o: { t: { e: { n: { t: { ".": 34 } } } } }
              }
            },
            a: { l: { g: { i: 56 } }, r: { t: { h: { r: 56 } } } },
            \u00E8: { d: { r: { e: 6 } } },
            l: { l: 3 },
            b: { r: { i: { l: { l: 45 } } } },
            o: { a: { c: { t: 27 } }, x: { y: 56 } },
            v: { a: { l: { e: { n: { t: { ".": 5 } } } } } }
          },
          e: {
            s: {
              c: { e: { n: { t: { ".": 4 } } }, o: { p: 23 }, h: 23 },
              t: { i: { m: { e: { n: { t: { ".": 18 } } } } } }
            },
            n: {
              i: { v: { r: 49 } },
              t: { r: { e: { g: { e: { n: { t: { ".": 45 } } } } } } }
            },
            u: { s: { t: { a: { t: 27 } } } },
            x: { t: { r: { a: [{ c: 19, i: 19 }, 51] } } },
            r: { m: { e: { n: { t: { ".": 3 } } } } }
          },
          d: {
            "'": 9,
            a: [{ m: { e: { n: { t: { ".": 3 } } } } }, 9],
            \u00E2: 9,
            d: { h: 6 },
            e: [{ ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }, 9],
            \u00E9: [
              {
                c: { a: { d: { e: { n: { t: { ".": 34 } } } } } },
                t: { r: { i: { m: { e: { n: { t: { ".": 45 } } } } } } }
              },
              9
            ],
            \u00E8: 9,
            \u00EA: 9,
            i: [
              {
                s: {
                  s: { i: { d: { e: { n: { t: { ".": 45 } } } } } },
                  c: { o: { p: 44 } },
                  t: { i: { l: { l: 33 } } }
                },
                l: { i: { g: { e: { n: { t: { ".": 34 } } } } } },
                a: {
                  p: {
                    h: { r: { a: { g: { m: { e: { n: { t: { ".": 62 } } } } } } } }
                  }
                }
              },
              9
            ],
            h: { a: { l: 48 }, o: { u: { d: 48 } } },
            \u00EE: 9,
            l: { e: { n: { t: { ".": 26 } } } },
            o: 9,
            \u00F4: 9,
            r: [{ e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } } }, 15],
            s: 6,
            u: 9,
            \u00FB: 9,
            y: 9
          },
          t: {
            r: [
              {
                i: { d: { e: { n: { t: { ".": 5 } } } } },
                u: { c: { u: { l: { e: { n: { t: { ".": 45 } } } } } } },
                a: {
                  n: {
                    s: {
                      p: [{ a: { r: { e: { n: { t: { ".": 52 } } } } } }, 21],
                      a: [{ c: { t: 71 }, t: { s: 71 } }, 63],
                      h: 21,
                      o: 63,
                      u: 63
                    }
                  }
                },
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }
              },
              15
            ],
            a: [
              {
                n: { g: { e: { n: { t: { ".": 5 } } } } },
                m: { e: { n: { t: { ".": 3 } } } },
                c: { h: { y: { a: 12 } } }
              },
              9
            ],
            e: [
              {
                r: { g: { e: { n: { t: { ".": 5 } } } } },
                m: {
                  p: { \u00E9: { r: { a: { m: { e: { n: { t: { ".": 52 } } } } } } } }
                },
                s: { t: { a: { m: { e: { n: { t: { ".": 45 } } } } } }, ".": 25 },
                ".": 25,
                n: { t: { ".": 26 } }
              },
              9
            ],
            h: [
              {
                r: [{ i: { l: { l: 45 } }, e: { ".": 25, s: { ".": 25 } } }, 3],
                ".": 25,
                e: {
                  ".": 25,
                  s: { ".": 25 },
                  r: { m: { o: { s: 13 } } },
                  u: { r: 73 }
                },
                l: 26,
                m: 26,
                n: 26,
                s: 26
              },
              15
            ],
            u: [
              {
                r: { b: { u: { l: { e: { n: { t: { ".": 45 } } } } } } },
                m: { e: { n: { t: { ".": 3 } } } },
                n: { g: { s: 21 } }
              },
              9
            ],
            o: [
              {
                m: { e: { n: { t: { ".": 3 } } } },
                r: { r: { e: { n: { t: { ".": 5 } } } } }
              },
              9
            ],
            \u00E2: 9,
            \u00E0: 9,
            c: { h: { i: { n: { t: 74 } } } },
            \u00E9: [{ l: { \u00E9: { e: 17, i: 17, o: { b: 17, p: 17 }, s: 17 } } }, 9],
            \u00E8: 9,
            \u00EA: 9,
            i: 9,
            \u00EE: 9,
            \u00F4: 9,
            t: { l: 6 },
            \u00FB: 9,
            y: 9
          },
          f: {
            a: [{ m: { e: { n: { t: { ".": 3 } } } } }, 9],
            \u00E2: 9,
            e: [{ ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }, 9],
            \u00E9: [{ c: { u: { l: { e: { n: { t: { ".": 34 } } } } } } }, 9],
            \u00E8: 9,
            \u00EA: 9,
            i: [
              {
                r: { m: { e: { n: { t: { ".": 22 } } } } },
                c: { h: { u: { m: { e: { n: { t: { ".": 45 } } } } } } }
              },
              9
            ],
            \u00EE: 9,
            l: [
              {
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } },
                a: { m: { m: { e: { n: { t: { ".": 18 } } } } } }
              },
              15
            ],
            o: 9,
            \u00F4: 9,
            r: [
              {
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } },
                i: { t: { i: { l: { l: 33 } } } }
              },
              15
            ],
            s: 6,
            u: [{ m: { e: { n: { t: { ".": 3 } } } } }, 9],
            \u00FB: 9,
            y: 9
          },
          g: {
            a: 9,
            \u00E2: 9,
            e: [{ ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }, 9],
            \u00E9: 9,
            \u00E8: 9,
            \u00EA: 9,
            h: { a: 15, e: 15, i: 15, o: 15, y: 15 },
            i: [{ l: { l: 5 } }, 9],
            \u00EE: 9,
            l: [{ e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } } }, 15],
            n: [{ e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } } }, 15],
            o: 9,
            \u00F4: 9,
            r: [
              {
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } },
                a: {
                  m: { m: { e: { n: { t: { ".": 18 } } } } },
                  n: {
                    d: {
                      i: { l: { o: { q: { u: { e: { n: { t: { ".": 35 } } } } } } } }
                    }
                  }
                }
              },
              15
            ],
            u: [{ e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } } }, 9],
            \u00FB: 9,
            s: 6,
            y: 9
          },
          s: {
            e: [
              {
                r: {
                  g: { e: { n: { t: { ".": 5 } } } },
                  p: { e: { n: { t: { ".": 5 } } } }
                },
                m: { i: { l: { l: 37 } } },
                s: { q: { u: { i: { a: 13 } } }, ".": 25 },
                ".": 25,
                n: { t: { ".": 26 } }
              },
              9
            ],
            u: [
              {
                c: { c: { u: { l: { e: { n: { t: { ".": 45 } } } } } } },
                b: { l: { i: { m: { e: { n: { t: { ".": 19 } } } } } }, s: 29 },
                m: { e: { n: { t: { ".": 3 } } } },
                r: {
                  \u00E9: { m: { i: { n: { e: { n: { t: { ".": 33 } } } } } } },
                  a: { h: 47 }
                },
                p: { e: { r: [{ o: 54, s: 54 }, 55] } }
              },
              9
            ],
            p: {
              o: { r: [{ u: { l: { e: { n: { t: { ".": 37 } } } } } }, 15] },
              a: { t: { i: { a: 15 } } },
              e: { r: { m: 15 } },
              h: { \u00E8: { r: 15 }, \u00E9: { r: 15 } },
              i: { e: { l: 15 }, r: { o: { s: 15 } } }
            },
            l: {
              a: { l: { o: { m: { e: { n: { t: { ".": 19 } } } } } }, v: 15 },
              o: { v: 15 }
            },
            a: 9,
            \u00E2: 9,
            c: {
              a: { p: { h: 15 } },
              l: { \u00E9: { r: 15 } },
              o: { p: 15 },
              h: [{ ".": 25, e: { ".": 25, s: { ".": 25 } }, s: 26 }, 15]
            },
            \u00E9: 9,
            \u00E8: 9,
            \u00EA: 9,
            h: [
              {
                ".": 25,
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } },
                m: 26,
                o: { m: 73 },
                r: 26,
                s: 26
              },
              15
            ],
            i: 9,
            \u00EE: 9,
            o: 9,
            \u00F4: 9,
            \u0153: 9,
            t: {
              a: { n: { d: { a: { r: { d: 15 } } } } },
              e: { i: { n: 15 } },
              \u00E9: { r: { \u00E9: { o: { s: 13 } } } },
              i: { g: { m: 15 } },
              o: { c: { k: 15 }, m: { o: { s: 15 } } },
              r: { o: { p: { h: 15 } }, u: { c: { t: { u: 15 } } } },
              y: { l: { e: 15 } }
            },
            \u00FB: 9,
            y: 9
          },
          o: {
            g: { n: { o: { m: { o: { n: { i: 23 } } }, s: { i: 23 } } } },
            p: { u: { l: { e: { n: { t: { ".": 5 } } } } } },
            m: {
              m: { e: { n: { t: { ".": 3 } } } },
              b: { u: { d: { s: 65 } } },
              n: { i: { s: 17, p: { o: { t: { e: { n: { t: { ".": 33 } } } } } } } }
            },
            r: { m: { e: { n: { t: { ".": 3 } } } } },
            b: { l: { o: { n: { g: 23 } } } },
            c: { t: { e: { t: 9 } } },
            d: { l: 6 },
            \u00E8: { d: { r: { e: 6 } } },
            i: { o: { n: { i: 56 } } },
            s: {
              t: {
                a: { s: 6, t: 6 },
                \u00E9: { r: { o: 6 } },
                i: { m: 6 },
                o: { m: 6 },
                r: {
                  a: { d: 6, t: { u: 6 } },
                  i: { c: { t: { i: { o: { n: 6 } } } } }
                }
              }
            },
            x: { y: { a: 29 } }
          },
          w: {
            a: [{ g: { n: 44 } }, 9],
            e: [{ ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }, 9],
            i: 9,
            o: 9,
            u: 9,
            r: 15
          },
          h: {
            a: 9,
            \u00E2: 9,
            e: [{ ".": 25, s: { ".": 25 } }, 9],
            \u00E9: [{ m: { i: { \u00E9: 53 }, o: { p: { t: 17 } } } }, 9],
            \u00E8: 9,
            \u00EA: 9,
            i: [{ l: { l: 5 } }, 9],
            \u00EE: 9,
            o: 9,
            \u00F4: 9,
            u: [{ m: { e: { n: { t: { ".": 3 } } } } }, 9],
            \u00FB: 9,
            y: [
              {
                p: {
                  e: { r: [{ a: 54, e: 54, \u00E9: 54, i: 54, o: 54, s: 54, u: 54 }, 55] },
                  o: { a: 17, e: 17, \u00E9: 17, i: 17, o: 17, s: 17, u: 17 }
                }
              },
              9
            ]
          },
          u: {
            c: { i: { l: { l: 43 } } },
            e: { v: { i: { l: { l: 37 } } } },
            v: { i: { l: { l: 43 } } },
            n: { i: { o: { v: 29 }, a: { x: 29 } } },
            s: { t: { r: 23 } }
          },
          v: {
            a: [
              {
                c: { i: { l: { l: 37 } } },
                n: { i: { l: { l: { i: { n: 45, s: 45 } } } } }
              },
              9
            ],
            i: [
              { l: { l: 5 }, d: { i: { m: { e: { n: { t: { ".": 18 } } } } } } },
              9
            ],
            e: [
              {
                n: {
                  i: { m: { e: { n: { t: { ".": 18 } } } } },
                  t: {
                    r: { i: { p: { o: { t: { e: { n: { t: { ".": 35 } } } } } } } },
                    ".": 26
                  }
                },
                ".": 25,
                s: { ".": 25 }
              },
              9
            ],
            \u00E2: 9,
            \u00E9: [{ l: { o: { s: { k: { i: 17 } } } } }, 9],
            \u00E8: 9,
            \u00EA: 9,
            \u00EE: 9,
            o: [{ l: { t: { a: { m: { p: 70 } } } } }, 9],
            \u00F4: 9,
            r: [{ e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } } }, 15],
            u: 9,
            \u00FB: 9,
            y: 9
          },
          l: {
            i: [{ l: { l: 5 } }, 9],
            l: { i: { o: { n: 32 } }, u: { m: { e: { n: { t: { ".": 22 } } } } } },
            a: [{ w: { r: { e: 44 } } }, 9],
            \u00E2: 9,
            \u00E0: 9,
            e: [{ ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }, 9],
            \u00E9: 9,
            \u00E8: 9,
            \u00EA: 9,
            \u00EE: 9,
            o: 9,
            \u00F4: 9,
            s: { t: 6 },
            u: 9,
            \u00FB: 9,
            y: 9,
            m: { e: { n: { t: { ".": 10 } } } }
          },
          x: { i: { l: { l: 5 } }, e: { n: { t: { ".": 26 } } } },
          k: {
            a: 9,
            \u00E2: 9,
            e: [{ ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }, 9],
            \u00E9: 9,
            \u00E8: 9,
            \u00EA: 9,
            h: [{ ".": 25 }, 15],
            i: 9,
            \u00EE: 9,
            o: 9,
            \u00F4: 9,
            r: 15,
            u: 9,
            \u00FB: 9,
            y: 9
          },
          \u00E2: { m: { e: { n: { t: { ".": 10 } } } } },
          q: [
            {
              u: {
                a: { m: { e: { n: { t: { ".": 22 } } } } },
                e: { ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }
              }
            },
            9
          ],
          \u00E8: { m: { e: { n: { t: { ".": 10 } } } } },
          n: {
            u: [{ t: { r: { i: { m: { e: { n: { t: { ".": 45 } } } } } } } }, 9],
            a: 9,
            \u00E2: 9,
            e: [{ ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }, 9],
            \u00E9: 9,
            \u00E8: 9,
            \u00EA: 9,
            i: 9,
            \u00EE: 9,
            o: 9,
            \u00F4: 9,
            \u0153: 9,
            \u00FB: 9,
            s: { a: { t: { ".": 64, s: { ".": 64 } } } },
            x: 56,
            y: 9
          },
          \u00F4: { m: { e: { n: { t: { ".": 10 } } } } },
          y: {
            a: { s: { t: { h: 56 } }, l: { g: { i: 56 } } },
            s: { t: { o: { m: 6 } } }
          },
          z: {
            a: 9,
            e: [{ ".": 25, s: { ".": 25 }, n: { t: { ".": 26 } } }, 9],
            \u00E9: 9,
            \u00E8: 9,
            i: 9,
            o: 9,
            u: 9,
            y: 9
          }
        },
        {}
      ]);
    }
  });

  // node_modules/hyphen/fr/index.js
  var require_fr2 = __commonJS({
    "node_modules/hyphen/fr/index.js"(exports, module) {
      module.exports = require_export_contract()(
        require_fr()
      );
    }
  });

  // node_modules/hyphen/patterns/it.js
  var require_it = __commonJS({
    "node_modules/hyphen/patterns/it.js"(exports, module) {
      (function(root, exports2) {
        if (typeof define === "function" && define.amd) {
          define([], function() {
            return exports2;
          });
        } else if (typeof module === "object" && module.exports) {
          module.exports = exports2;
        } else {
          root.hyphenationPatternsIt = exports2;
        }
      })(exports, [
        [
          [0, 3, 2],
          [0, 0, 0, 0, 1],
          [0, 0, 0, 0, 3, 2],
          [0, 0, 0, 1],
          [0, 0, 4, 3],
          [0, 0, 0, 0, 0, 2, 1],
          [0, 0, 0, 0, 0, 0, 1],
          [0, 0, 2, 3],
          [0, 2, 1],
          [0, 0, 0, 0, 2, 3],
          [0, 0, 0, 0, 3],
          [0, 0, 3, 2],
          [0, 0, 0, 0, 0, 1],
          [0, 0, 2],
          [0, 2],
          [0, 0, 1, 2],
          [0, 0, 0, 2, 0, 3],
          [0, 0, 0, 2, 1],
          [2, 2],
          [0, 1],
          [2],
          [1],
          [2, 0, 2],
          [2, 3, 2],
          [0, 2, 3],
          [3, 2],
          [0, 2, 2, 3],
          [1, 2],
          [2, 3],
          [0, 4, 3],
          [4],
          [2, 1]
        ],
        {
          ".": {
            a: { p: { n: 0 }, n: { t: { i: [{ m: { n: 2 } }, 1] } } },
            b: { i: { o: 3 } },
            c: [
              {
                a: { p: { s: 4 } },
                i: { r: { c: { u: { m: 5 } } } },
                o: { n: { t: { r: { o: 6 } } } }
              },
              14
            ],
            d: [{ i: { s: { c: { i: { n: { e: 7 } } } } } }, 14],
            e: { x: { e: { u: 8 } } },
            f: { r: { a: { n: { k: 9 } }, e: { e: 10 } } },
            l: { i: { p: { s: { a: 11 } } } },
            n: { a: { r: { c: { o: 12 } } } },
            o: { p: { t: { o: 1 } }, r: { t: { o: { p: 2 } } } },
            p: {
              a: { r: { a: 1 } },
              h: { l: 13, r: 13 },
              o: { l: { i: { p: 2 } } },
              r: { e: 3 },
              s: 14
            },
            r: { e: { i: { s: { c: { r: 15 } } } } },
            s: { h: { a: { r: { e: 16 } } }, u: { b: { l: { u: 7 }, r: 7 } } },
            t: [
              {
                r: { a: { n: { s: { c: 9, d: 9, l: 9, n: 9, p: 9, r: 9, t: 9 } } } }
              },
              14
            ],
            w: { a: { g: { n: 7 } }, e: { l: { t: 17 } } },
            h: 14,
            j: 14,
            k: 14,
            z: 14
          },
          "'": 18,
          a: {
            i: { a: 19, e: 19, o: 19, u: 19 },
            u: { o: 19 },
            y: { a: 19 },
            t: { ".": 20 }
          },
          e: { i: { u: 19 }, w: 14 },
          o: { i: { a: 19, e: 19, o: 19, u: 19 } },
          b: [
            {
              b: 20,
              c: 20,
              d: 20,
              f: 20,
              m: 20,
              n: 20,
              p: 20,
              s: 20,
              t: 20,
              v: 20,
              l: 14,
              r: 14,
              ".": 20,
              "'": 20
            },
            21
          ],
          c: [
            {
              b: 20,
              c: 20,
              d: 20,
              f: 20,
              k: 20,
              m: 20,
              n: 20,
              q: 20,
              s: 20,
              t: 20,
              z: 20,
              h: [
                {
                  h: 20,
                  ".": 20,
                  "'": { ".": 20, "'": { ".": 20 } },
                  b: 20,
                  r: 13,
                  n: 20
                },
                14
              ],
              l: 14,
              r: 14,
              ".": 20,
              "'": 20
            },
            21
          ],
          d: [
            {
              b: 20,
              d: 20,
              g: 20,
              l: 20,
              m: 20,
              n: 20,
              p: 20,
              r: 14,
              s: 20,
              t: 20,
              v: 20,
              w: 20,
              ".": 20,
              "'": 20
            },
            21
          ],
          f: [
            {
              b: 20,
              g: 20,
              f: 20,
              n: 20,
              l: 14,
              r: 14,
              s: 20,
              t: 20,
              ".": 20,
              "'": 20
            },
            21
          ],
          g: [
            {
              b: 20,
              d: 20,
              f: 20,
              g: 20,
              h: [{ t: 22 }, 14],
              l: 14,
              m: 20,
              n: 14,
              p: 20,
              r: 14,
              s: 20,
              t: 20,
              v: 20,
              w: 20,
              z: 20,
              ".": 20,
              "'": 20
            },
            21
          ],
          h: [
            {
              b: 20,
              d: 20,
              h: 20,
              i: { p: { n: 11 } },
              l: 14,
              m: 20,
              n: 20,
              r: 20,
              v: 20,
              ".": 20,
              "'": 20
            },
            21
          ],
          j: [{ ".": 20, "'": 20 }, 21],
          k: [
            {
              g: 20,
              f: 20,
              h: 14,
              k: 20,
              l: 14,
              m: 20,
              r: 14,
              s: 20,
              t: 20,
              ".": 20,
              "'": 20
            },
            21
          ],
          l: [
            {
              b: 20,
              c: 20,
              d: 20,
              f: 23,
              g: 20,
              h: 14,
              j: 14,
              k: 20,
              l: 20,
              m: 20,
              n: 20,
              p: 20,
              q: 20,
              r: 20,
              s: 20,
              t: 20,
              v: 20,
              w: 20,
              z: 20,
              ".": 20,
              "'": { ".": 20, "'": 20 }
            },
            21
          ],
          m: [
            {
              b: 20,
              c: 20,
              f: 20,
              l: 20,
              m: 20,
              n: 20,
              p: 20,
              q: 20,
              r: 20,
              s: 20,
              t: 20,
              v: 20,
              w: 20,
              ".": 20,
              "'": 20
            },
            21
          ],
          n: [
            {
              b: 20,
              c: 20,
              d: 20,
              f: 20,
              g: [{ n: 24 }, 20],
              k: 20,
              l: 20,
              m: 20,
              n: 20,
              p: 20,
              q: 20,
              r: 20,
              s: [{ f: { e: { r: 24 } } }, 20],
              t: 20,
              v: 20,
              z: 20,
              h: { e: { i: { t: 20 } } },
              ".": 20,
              "'": 20
            },
            21
          ],
          p: [
            {
              d: 20,
              h: 14,
              l: 14,
              n: [{ e: 25 }, 20],
              p: 20,
              r: 14,
              s: [{ i: { c: 25 } }, 20],
              t: 20,
              z: 20,
              ".": 20,
              "'": 20
            },
            21
          ],
          q: [{ q: 20, ".": 20, "'": 20 }, 21],
          r: [
            {
              b: 20,
              c: 20,
              d: 20,
              f: 20,
              h: 14,
              g: 20,
              k: 20,
              l: 20,
              m: 20,
              n: 20,
              p: 20,
              q: 20,
              r: 20,
              s: 20,
              t: [{ s: 26 }, 20],
              v: 20,
              x: 20,
              w: 20,
              z: 20,
              ".": 20,
              "'": 20
            },
            21
          ],
          s: [
            {
              h: { m: 20, ".": 20, "'": 20 },
              s: [{ m: 29 }, 28],
              p: { n: 23 },
              t: {
                b: 20,
                c: 20,
                d: 20,
                f: 20,
                g: 20,
                m: 20,
                n: 20,
                p: 20,
                s: 20,
                t: 20,
                v: 20
              },
              z: 20,
              ".": 30,
              "'": { ".": 30, "'": 30 }
            },
            27
          ],
          t: [
            {
              b: 20,
              c: 20,
              d: 20,
              f: 20,
              g: 20,
              h: [{ ".": 20 }, 14],
              l: 14,
              m: 20,
              n: 20,
              p: 20,
              r: 14,
              s: [{ c: { h: 25 } }, 14],
              t: [{ s: 24 }, 20],
              v: 20,
              w: 20,
              z: [{ k: 20, s: 13 }, 14],
              ".": 20,
              "'": { ".": 20, "'": 20 }
            },
            21
          ],
          v: [{ c: 20, l: 14, r: 14, v: 20, ".": 20, "'": { ".": 20, "'": 20 } }, 21],
          w: [{ h: 14, a: { r: 13 }, y: 31, ".": 20, "'": 20 }, 21],
          x: [
            {
              b: 20,
              c: 20,
              f: 20,
              h: 20,
              m: 20,
              p: 20,
              t: 20,
              w: 20,
              ".": 20,
              "'": 20
            },
            21
          ],
          y: { o: { u: 19 }, i: 19 },
          z: [
            {
              b: 20,
              d: 20,
              l: 20,
              n: 20,
              p: 20,
              t: 20,
              s: 20,
              v: 20,
              z: 20,
              ".": 20,
              "'": { ".": 20, "'": 20 }
            },
            21
          ]
        },
        {}
      ]);
    }
  });

  // node_modules/hyphen/it/index.js
  var require_it2 = __commonJS({
    "node_modules/hyphen/it/index.js"(exports, module) {
      module.exports = require_export_contract()(
        require_it()
      );
    }
  });

  // src/justifier.js
  var justifier_exports = {};
  __export(justifier_exports, {
    ecarts: () => ecarts,
    justifier: () => justifier,
    stats: () => stats,
    termine: () => termine
  });

  // node_modules/fast-justify/dist/errors.js
  var e = class extends RangeError {
    constructor(e2) {
      super(e2), this.name = `InvalidInputError`;
    }
  };

  // node_modules/fast-justify/dist/solve.js
  var t = { stretch: 0.6, shrink: 0.25, mode: `balanced`, letterSpacing: 0.3, hangPunctuation: 1, hangQuotes: 0.3, protrusion: 1, lastLineFill: 0.33 };
  var n = /* @__PURE__ */ new Set([...Object.keys(t), `lineCount`]);
  var r = (e2) => Number.isFinite(e2) && e2 >= 0;
  var i = (t3) => {
    let n5 = typeof t3 == `number` ? [t3] : t3;
    if (!Array.isArray(n5) || n5.length === 0) throw new e(`Measure must be positive`);
    for (let t4 = 0; t4 < n5.length; t4++) if (!(Number.isFinite(n5[t4]) && n5[t4] > 0)) throw new e(`Measure must be positive`);
    return n5;
  };
  var a = (i5) => {
    for (let t3 of Object.keys(i5)) if (!n.has(t3)) throw new e(`Unknown option: ${t3}`);
    let a3 = { stretch: i5.stretch === void 0 ? t.stretch : i5.stretch, shrink: i5.shrink === void 0 ? t.shrink : i5.shrink, mode: i5.mode === void 0 ? t.mode : i5.mode, letterSpacing: i5.letterSpacing === void 0 ? t.letterSpacing : i5.letterSpacing, hangPunctuation: i5.hangPunctuation === void 0 ? t.hangPunctuation : i5.hangPunctuation, hangQuotes: i5.hangQuotes === void 0 ? t.hangQuotes : i5.hangQuotes, protrusion: i5.protrusion === void 0 ? t.protrusion : i5.protrusion, lastLineFill: i5.lastLineFill === void 0 ? t.lastLineFill : i5.lastLineFill, lineCount: i5.lineCount };
    if (a3.mode !== `balanced` && a3.mode !== `strict`) throw new e(`Unknown fitting mode`);
    if (a3.lineCount !== void 0 && a3.lineCount !== `ragged` && !(Number.isInteger(a3.lineCount) && a3.lineCount > 0)) throw new e(`Invalid line count`);
    if (![a3.stretch, a3.shrink, a3.letterSpacing, a3.hangPunctuation, a3.hangQuotes, a3.protrusion, a3.lastLineFill].every(r)) throw new e(`Policy values must be finite and nonnegative`);
    if (a3.shrink > 1 || a3.lastLineFill > 1 || a3.hangPunctuation > 1 || a3.hangQuotes > 1 || a3.protrusion > 1) throw new e(`Shrink, lastLineFill, hangPunctuation, hangQuotes, and protrusion must be at most 1`);
    return a3;
  };
  var o = (e2) => {
    let t3;
    return (n5) => (t3 ??= new RegExp(e2, `u`)).test(n5);
  };
  var s = (e2) => e2 >= 8208 && e2 <= 8286;
  var c = (e2) => {
    for (let t3 = 0; t3 < e2.length; t3++) {
      let n5 = e2.charCodeAt(t3);
      if (!(n5 < 768 ? n5 !== 13 && n5 !== 173 : s(n5) && !(n5 >= 8234 && n5 <= 8238))) return false;
    }
    return true;
  };
  var l = (e2) => e2 >= 65 && e2 <= 90 || e2 >= 97 && e2 <= 122;
  var u = () => {
    let e2, t3 = o(`^[\\p{Script=Common}\\p{Script=Inherited}\\p{M}]`), n5 = o(`^[\\p{Script=Arabic}\\p{Script=Syriac}\\p{Script=Nko}\\p{Script=Mongolian}\\p{Script=Mandaic}\\p{Script=Phags_Pa}\\p{Script=Hanifi_Rohingya}]`), r5 = o(`^\\p{Default_Ignorable_Code_Point}+$`), i5 = o(`^(?:\\p{M}|\\p{Grapheme_Extend}|\\p{Emoji_Modifier}|\\u200d)`);
    return { isNeutral: t3, hasLeadingMark: (e3) => {
      let t4 = e3.charCodeAt(0);
      return t4 >= 768 && !s(t4) && i5(e3);
    }, getGraphemes: (t4) => (e2 ??= new Intl.Segmenter(void 0, { granularity: `grapheme` })).segment(t4), getKind: (e3) => {
      let i6 = e3.charCodeAt(0);
      return i6 === 32 || i6 === 160 ? `space` : r5(e3) ? `ignorable` : t3(e3) ? `neutral` : n5(e3) ? `cursive` : `letter`;
    } };
  };
  var d = (e2) => e2 === `letter` || e2 === `cursive`;
  var f = (e2, t3) => {
    for (let n5 of e2) if (c(n5)) for (let e3 = 0; e3 < n5.length; e3++) {
      let r5 = n5.charCodeAt(e3);
      if (l(r5) || r5 >= 128 && !s(r5) && !t3.isNeutral(n5[e3])) return false;
    }
    else for (let e3 of t3.getGraphemes(n5)) {
      let n6 = t3.getKind(e3.segment);
      if (d(n6)) return n6 === `cursive`;
    }
    return false;
  };
  var p = (e2, t3 = u()) => {
    let n5 = f(e2, t3), r5 = n5, i5 = new Uint8Array(e2.length), a3 = new Uint8Array(e2.length), o3 = false, s3 = new Int32Array(e2.length), p3 = [], m2 = [], h3 = 0, g3 = () => {
      let n6 = new Int32Array(e2.length + 1), r6 = new Int32Array(e2.length + 1), a4 = [], o4 = [], u3 = [], f3 = [], h4 = (e3, t4) => {
        e3 === `neutral` && f3.push(t4), d(e3) && (a4.push(+(e3 === `cursive`)), o4.push(f3.length), u3.push(t4));
      };
      for (let a5 = 0; a5 < e2.length; a5++) {
        let o5 = e2[a5], d3 = s3[a5], g4 = a5 + 1 < e2.length ? s3[a5 + 1] : p3.length;
        if (d3 < g4) for (let e3 = d3; e3 < g4; e3++) (i5[a5] === 0 || m2[e3] > 0) && h4(p3[e3], m2[e3]);
        else if (c(o5)) for (let e3 = 0; e3 < o5.length; e3++) {
          let n7 = o5.charCodeAt(e3);
          h4(n7 >= 128 ? t3.getKind(o5[e3]) : l(n7) ? `letter` : `neutral`, e3);
        }
        else for (let e3 of t3.getGraphemes(o5)) (i5[a5] === 0 || e3.index > 0) && h4(t3.getKind(e3.segment), e3.index);
        n6[a5 + 1] = u3.length, r6[a5 + 1] = f3.length;
      }
      return { strongs: n6, neutrals: r6, isCursive: Uint8Array.from(a4), strongNeutrals: Int32Array.from(o4), strongOffsets: Int32Array.from(u3), neutralOffsets: Int32Array.from(f3) };
    };
    return { count: (l4) => {
      let u3 = h3++, f3 = e2[u3];
      if (s3[u3] = p3.length, !n5 && c(f3)) {
        for (let e3 = 0; l4 !== void 0 && e3 <= f3.length; e3++) l4[e3] = e3;
        return f3.length;
      }
      let g4 = r5, _3, v3 = 0;
      for (let e3 of t3.getGraphemes(f3)) {
        l4 !== void 0 && (l4[e3.index] = v3, l4.fill(NaN, e3.index + 1, e3.index + e3.segment.length));
        let i6 = t3.getKind(e3.segment);
        _3 ??= i6, g4 && (p3.push(i6), m2.push(e3.index)), d(i6) && (n5 = i6 === `cursive`), r5 ||= n5, (i6 === `space` || i6 === `letter` || i6 === `neutral` && !n5) && v3++;
      }
      return (_3 === `neutral` || _3 === `ignorable`) && t3.hasLeadingMark(f3) && (i5[u3] = 1, a3[u3] = +(_3 === `neutral`), o3 ||= _3 === `neutral`), l4 !== void 0 && (l4[f3.length] = v3), v3;
    }, getScripts: () => r5 ? g3() : void 0, getLeadingMarks: () => {
      if (!o3) return;
      let t4 = new Int32Array(e2.length + 1);
      for (let n6 = 0; n6 < e2.length; n6++) t4[n6 + 1] = t4[n6] + a3[n6];
      return t4;
    } };
  };
  var h = (e2) => e2 * e2 * e2;
  var g = (e2, t3, n5, r5, i5) => 100 * h(e2 / Math.max(i5, t3 + Math.min(n5 * 0.15, r5 * i5)));
  var _ = Math.cbrt(2);
  var v = (e2, t3) => e2 > t3 * _ + 0.01;
  var y = (e2, t3, n5, r5) => t3 * e2 * r5.stretch + n5 * r5.letterSpacing;
  var b = (e2, t3, n5, r5, i5) => e2 + y(r5, t3, n5, i5) * _ >= 0;
  var x = (e2, t3, n5, r5, i5, a3) => v(i5 - n5, y(e2, t3, r5, a3));
  var S = (e2, t3, n5, r5, i5, a3) => {
    let o3 = y(e2, t3, r5, a3);
    return v(i5 - n5 - 1e-9 * (i5 + n5 + o3), o3);
  };
  var C = (e2, t3, n5, r5, i5, a3) => {
    let o3 = t3 * e2 * a3.shrink + r5 * a3.letterSpacing;
    return i5 - n5 + o3 < -0.01 - 1e-9 * (i5 + n5 + o3);
  };
  var w = (e2, t3, n5, r5, i5, a3, o3) => {
    let s3 = e2 + i5 - t3;
    return s3 > 0 ? 1 + g(s3, y(a3, r5, n5, o3), e2, r5, a3) : 1;
  };
  var T = () => ({ start: 0, end: 0, width: 0, naturalWidth: 0, wordSpacing: 0, letterSpacing: 0, endHang: 0, startHang: 0, residual: 0, isRelaxed: false, demerits: 0, isLast: false, startOffset: void 0, endOffset: void 0, isHyphenated: false, fitness: 0 });
  var E = (e2, t3) => t3 === `balanced` ? 1e6 + e2 * e2 * 1e4 : 1e4 + e2 * e2 * 100;
  var D = (e2, t3, n5, r5) => {
    if (r5.mode === `strict` || t3 === 0 || e2.residual === 0) return;
    let i5 = Math.max(-n5 * r5.shrink, e2.wordSpacing + e2.residual / t3), a3 = i5 - e2.wordSpacing;
    e2.isRelaxed = Math.abs(a3) > 1e-9, e2.residual -= a3 * t3, Math.abs(e2.residual) < 1e-9 && (e2.residual = 0), e2.wordSpacing = i5;
  };
  var O = (e2, t3, n5, r5, i5, a3, o3, s3, c4, l4, u3, d3) => {
    let f3 = t3 + a3 + o3, p3 = s3 && n5 <= f3 ? 0 : f3 - n5, m2 = i5 * l4 * (p3 >= 0 ? u3.stretch : u3.shrink), _3 = r5 * u3.letterSpacing, y3 = m2 + _3, b3 = y3 > 0 ? Math.min(1, Math.abs(p3) / y3) : 0, x2 = Math.sign(p3), S2 = p3 - x2 * b3 * y3, C2 = y3 > 0 ? p3 / y3 : p3 === 0 ? 0 : x2 * (1 / 0);
    e2.width = t3, e2.naturalWidth = n5, e2.wordSpacing = i5 > 0 ? x2 * b3 * m2 / i5 : 0, e2.letterSpacing = x2 * b3 * u3.letterSpacing, e2.endHang = a3, e2.startHang = o3, e2.residual = S2, e2.isRelaxed = false, e2.isLast = s3, e2.fitness = C2 < -0.5 ? 0 : C2 <= 0.5 ? 1 : C2 <= 1 ? 2 : 3, D(e2, i5, l4, u3);
    let w2 = Math.abs(e2.residual) > 0.01;
    if (u3.mode === `balanced` && !d3 && (v(p3, y3) || w2)) return e2.demerits = 1 / 0, e2;
    let T2 = d3 && p3 > 0 ? g(p3, y3, t3, i5, l4) : u3.mode === `balanced` ? 100 * h(b3 + Math.abs(S2) / Math.max(y3, i5 * l4, l4)) : 100 * h(b3), O2 = s3 && c4 ? Math.min(1e4, 100 * h(Math.max(0, u3.lastLineFill * t3 - n5) / Math.max(l4, i5 * l4 * u3.stretch + _3))) : 0;
    return e2.demerits = 1 + T2 * (p3 < 0 ? 2 : 1) + (w2 ? E(e2.residual, e2.residual < 0 ? u3.mode : `strict`) : 0) + O2, e2;
  };
  var k = (e2, t3) => e2[Math.min(t3, e2.length - 1)];
  var A = (e2, t3, n5, r5) => {
    let i5 = 0, a3 = t3 * e2 * Float64Array.BYTES_PER_ELEMENT, o3 = a3 + n5 * e2 * Int32Array.BYTES_PER_ELEMENT, s3 = new ArrayBuffer(o3 + r5 * e2);
    return { takeFloats: () => {
      let t4 = new Float64Array(s3, i5, e2);
      return i5 += e2 * Float64Array.BYTES_PER_ELEMENT, t4;
    }, takeInts: () => {
      let t4 = new Int32Array(s3, a3, e2);
      return a3 += e2 * Int32Array.BYTES_PER_ELEMENT, t4;
    }, takeBytes: () => {
      let t4 = new Uint8Array(s3, o3, e2);
      return o3 += e2, t4;
    } };
  };
  var ee = (e2, t3, n5, r5) => {
    let i5 = t3 > 0 ? t3 + 1 : e2.length;
    if (r5 !== void 0 && r5.lineCount === i5) return r5;
    let a3 = 4 * i5, o3 = A((n5 + 1) * a3, 1, 1, 0);
    return { lineCount: i5, stateCount: a3, openLineCount: t3 > 0 ? t3 : i5, finalSlot: n5 * a3 + t3 * 4, finalCount: t3 > 0 ? 4 : a3, costs: o3.takeFloats(), previous: o3.takeInts() };
  };
  var j = (e2, t3, n5) => {
    for (let r5 = t3; r5 < t3 + n5; r5++) if (e2[r5] !== 1 / 0) return true;
    return false;
  };
  var M = (e2) => j(e2.costs, e2.finalSlot, e2.finalCount);
  var te = (e2, t3, n5, r5, i5, a3) => {
    for (let o3 = 0; o3 < 4; o3++) {
      let s3 = e2[n5 + o3] + i5.demerits + (a3 && Math.abs(o3 - i5.fitness) > 1 ? 100 : 0);
      s3 < e2[r5] && (e2[r5] = s3, t3[r5] = n5 + o3);
    }
  };
  var ne = (e2, t3, n5) => {
    let r5 = t3;
    for (let i5 = t3 + 1; i5 < t3 + n5; i5++) e2[i5] < e2[r5] && (r5 = i5);
    return r5;
  };
  var N = (e2, t3, n5) => {
    let r5 = ne(e2.costs, e2.finalSlot, e2.finalCount), i5 = [];
    for (let t4 = r5; t4 >= e2.stateCount; t4 = e2.previous[t4]) {
      let r6 = e2.previous[t4], a3 = Math.floor(r6 / e2.stateCount), o3 = Math.floor(r6 % e2.stateCount / 4), s3 = { ...n5(a3, Math.floor(t4 / e2.stateCount), o3) };
      a3 > 0 && Math.abs(r6 % 4 - s3.fitness) > 1 && (s3.demerits += 100), i5.push(s3);
    }
    return { lines: i5.reverse(), demerits: e2.costs[r5], candidates: t3 };
  };
  var re = (e2, t3) => {
    if (!(e2.space * (1 - t3.shrink) >= t3.letterSpacing)) return false;
    let n5 = e2.kerning, r5 = e2.spaceDeltas;
    for (let i6 = 1; (n5 !== void 0 || r5 !== void 0) && i6 < e2.words.length; i6++) {
      let a3 = (n5 === void 0 ? 0 : n5[i6] - n5[i6 - 1]) + (r5 === void 0 ? 0 : r5[i6] - r5[i6 - 1]);
      if (!(e2.space * (1 - t3.shrink) + a3 >= t3.letterSpacing)) return false;
    }
    let i5 = e2.noBreakSpaces;
    for (let n6 = 0; n6 < e2.words.length; n6++) {
      let r6 = e2.widths[n6 + 1] - e2.widths[n6], a3 = e2.characters[n6 + 1] - e2.characters[n6], o3 = i5 === void 0 ? 0 : (i5[n6 + 1] - i5[n6]) * e2.space;
      if (!(r6 >= a3 * t3.letterSpacing + o3 * t3.shrink)) return false;
    }
    return true;
  };
  var P = (e2) => {
    let t3 = e2[0];
    for (let n5 = 1; n5 < e2.length; n5++) t3 = Math.max(t3, e2[n5]);
    return t3;
  };
  var F = (e2) => {
    let t3 = e2[0];
    for (let n5 = 1; n5 < e2.length; n5++) t3 = Math.min(t3, e2[n5]);
    return t3;
  };
  var ie = (e2, t3) => Math.min(e2[t3], e2[t3 + 1], e2[t3 + 2], e2[t3 + 3]);
  var ae = (e2, t3, n5) => {
    let r5 = 0, i5 = Math.min(t3, e2.lineCount - 1);
    for (let t4 = Math.min(2, e2.lineCount - 1); t4 <= i5; t4++) {
      let i6 = n5 * e2.stateCount + t4 * 4;
      r5 = Math.max(r5, Math.min(e2.costs[i6], (ie(e2.costs, i6) + 100) * 1.000000001));
    }
    return r5;
  };
  var I = (e2, t3) => {
    if (e2 === void 0) return true;
    for (let n5 of e2) {
      if (n5 === void 0) continue;
      let e3 = n5.offsets.length;
      for (let r5 = 1; r5 < e3; r5++) for (let i5 = 0; i5 < r5; i5++) {
        let a3 = R(n5, i5, r5), o3 = n5.characters[a3];
        if (!(n5.widths[a3] >= o3 * t3.letterSpacing) || r5 < e3 - 1 && !(n5.hyphenWidths[a3] >= o3 * t3.letterSpacing)) return false;
        if (i5 === 0) continue;
        let s3 = a3 - e3, c4 = n5.characters[s3] - o3;
        if (!(n5.widths[s3] - n5.widths[a3] >= c4 * t3.letterSpacing) || r5 < e3 - 1 && !(n5.hyphenWidths[s3] - n5.hyphenWidths[a3] >= c4 * t3.letterSpacing)) return false;
      }
    }
    return true;
  };
  var L = (e2, t3, n5) => {
    let r5 = e2.space, i5 = e2.scripts, a3 = t3.scripts;
    if (i5 === void 0 || a3 === void 0) return { isMonotone: true, isCapacityMonotone: true };
    let o3 = true, s3 = (e3, t4, i6, a4) => (o3 &&= y(r5, t4, i6, n5) >= 0, e3 - t4 * r5 * n5.shrink >= a4 * n5.letterSpacing && b(e3, t4, i6, r5, n5));
    for (let n6 = 1; n6 < t3.lastBreak; n6++) {
      let r6 = n6 - 1, o4 = a3.strongs[n6], c4 = o4 < i5.isCursive.length, l4 = o4 > a3.strongs[r6], u3 = l4 ? a3.startCorrections[r6] : (a3.startNeutrals[n6] - a3.startNeutrals[r6]) * a3.isCursiveBefore[n6], d3 = l4 ? a3.isCursiveBefore[n6] * (1 + (c4 ? i5.strongNeutrals[o4] : i5.neutrals[e2.words.length]) - a3.startNeutrals[n6]) : 0, f3 = c4 ? a3.startCorrections[r6] - a3.startCorrections[n6] : u3, p3 = Math.min(u3 - d3, f3), m2 = Math.max(u3, f3);
      if (p3 === 0 && m2 === 0) continue;
      let h3 = t3.startCharacters[n6] - t3.startCharacters[r6];
      if (!s3(t3.startNaturals[n6] - t3.startNaturals[r6] + (t3.firstWords[n6] - t3.firstWords[r6]) * e2.space, t3.startSpaces[n6] - t3.startSpaces[r6], h3 + p3, h3 + m2)) return { isMonotone: false, isCapacityMonotone: false };
      let g3 = e2.hyphenation?.[t3.firstWords[n6]];
      for (let e3 = n6 + 1; g3 !== void 0 && t3.offsets[n6] > 0 && t3.offsets[e3] > 0; e3++) {
        let i6 = R(g3, t3.parts[n6], t3.parts[e3]), a4 = R(g3, t3.parts[r6], t3.parts[e3]), o5 = g3.characters[a4] - g3.characters[i6];
        if (!s3(g3.hyphenWidths[a4] - g3.hyphenWidths[i6], 0, o5 + p3, o5 + m2)) return { isMonotone: false, isCapacityMonotone: false };
      }
    }
    return { isMonotone: true, isCapacityMonotone: o3 };
  };
  var oe = (e2, t3, n5, r5) => {
    let i5 = t3.residual + (n5 - t3.width) + r5 - t3.startHang;
    return i5 < -0.01 ? 1 + E(i5, e2.mode) : 0;
  };
  var R = (e2, t3, n5) => t3 * e2.offsets.length + n5;
  var se = (e2) => {
    let t3 = e2.hyphenation, n5 = e2.words.length, r5 = n5;
    for (let e3 = 0; t3 !== void 0 && e3 < n5; e3++) {
      let n6 = t3[e3];
      n6 !== void 0 && (r5 += n6.offsets.length - 2);
    }
    let i5 = e2.noBreakSpaces, a3 = A(r5 + 1, 4, i5 === void 0 ? 4 : 6, 1), o3 = a3.takeInts(), s3 = a3.takeInts(), c4 = { lastBreak: r5, firstWords: o3, parts: a3.takeInts(), offsets: a3.takeInts(), isExplicit: a3.takeBytes(), lastWords: s3, startNaturals: a3.takeFloats(), endNaturals: a3.takeFloats(), startCharacters: a3.takeFloats(), endCharacters: a3.takeFloats(), startSpaces: i5 === void 0 ? o3 : a3.takeInts(), endSpaces: i5 === void 0 ? s3 : a3.takeInts(), scripts: void 0 }, l4 = e2.scripts, u3 = e2.widths, d3 = e2.characters, f3 = e2.kerning, p3 = e2.spaceDeltas, m2 = 0, h3 = 0;
    for (let r6 = 0; r6 < n5; r6++) {
      let n6 = (f3 === void 0 ? 0 : f3[r6]) + (p3 === void 0 ? 0 : p3[r6]), a4 = r6 + (i5 === void 0 ? 0 : i5[r6]);
      z(e2, r6) && (l4 === void 0 || l4.isCursive[Math.max(l4.strongs[r6] - 1, 0)] === 0) && h3++;
      let o4 = d3[r6] + r6 - h3;
      c4.startNaturals[m2] = u3[r6] + n6, c4.startCharacters[m2] = o4, i5 !== void 0 && (c4.startSpaces[m2] = a4), m2++;
      let s4 = t3?.[r6], g3 = s4 === void 0 ? 0 : s4.offsets.length;
      for (let e3 = 1; s4 !== void 0 && e3 < g3 - 1; e3++) {
        let t4 = +!!s4.isExplicit?.[e3], l5 = R(s4, e3, g3 - 1), f4 = R(s4, 0, e3);
        c4.firstWords[m2] = r6, c4.lastWords[m2] = r6, c4.parts[m2] = e3, c4.offsets[m2] = s4.offsets[e3], c4.isExplicit[m2] = t4, c4.startNaturals[m2] = u3[r6 + 1] - s4.widths[l5] + n6, c4.startCharacters[m2] = d3[r6 + 1] - s4.characters[l5] + r6 - h3, c4.endNaturals[m2] = u3[r6] + s4.hyphenWidths[f4] + n6, c4.endCharacters[m2] = o4 + s4.characters[f4] + 1 - t4, i5 !== void 0 && (c4.startSpaces[m2] = a4, c4.endSpaces[m2] = a4), m2++;
      }
      c4.firstWords[m2] = r6 + 1, c4.lastWords[m2] = r6, c4.endNaturals[m2] = u3[r6 + 1] + n6, c4.endCharacters[m2] = d3[r6 + 1] + r6 - h3, i5 !== void 0 && (c4.endSpaces[m2] = r6 + i5[r6 + 1]);
    }
    return c4.scripts = l4 === void 0 ? void 0 : B(e2, l4, c4), c4;
  };
  var z = (e2, t3) => e2.leadingMarks !== void 0 && e2.leadingMarks[t3 + 1] > e2.leadingMarks[t3];
  var B = (e2, t3, n5) => {
    let r5 = A(n5.lastBreak + 1, 0, 4, 2), i5 = { strongs: r5.takeInts(), neutrals: r5.takeInts(), startNeutrals: r5.takeInts(), startCorrections: r5.takeInts(), isCursiveBefore: r5.takeBytes(), endHyphens: r5.takeBytes() };
    for (let r6 = 0; r6 <= n5.lastBreak; r6++) {
      let a3 = n5.firstWords[r6], o3 = n5.offsets[r6], s3 = t3.strongs[a3];
      for (; o3 > 0 && s3 < t3.strongs[a3 + 1] && t3.strongOffsets[s3] < o3; ) s3++;
      let c4 = t3.neutrals[a3];
      for (; o3 > 0 && c4 < t3.neutrals[a3 + 1] && t3.neutralOffsets[c4] < o3; ) c4++;
      let l4 = t3.isCursive[Math.max(s3 - 1, 0)], u3 = o3 === 0 && a3 < e2.words.length && z(e2, a3) ? c4 - 1 : c4;
      i5.strongs[r6] = s3, i5.neutrals[r6] = c4, i5.startNeutrals[r6] = u3, i5.isCursiveBefore[r6] = l4, i5.endHyphens[r6] = o3 > 0 && n5.isExplicit[r6] === 0 ? l4 : 0, i5.startCorrections[r6] = s3 < t3.isCursive.length ? (t3.strongNeutrals[s3] - u3) * (l4 - t3.isCursive[s3]) : 0;
    }
    return i5;
  };
  var V = (e2, t3, n5) => e2.strongs[n5] > e2.strongs[t3] ? e2.startCorrections[t3] - e2.endHyphens[n5] : (e2.neutrals[n5] - e2.startNeutrals[t3]) * e2.isCursiveBefore[t3];
  var H = (e2, t3, n5, r5) => R(t3, e2.parts[n5], e2.offsets[r5] > 0 ? e2.parts[r5] : t3.offsets.length - 1);
  var U = (e2, t3, n5, r5) => {
    let i5 = e2.hyphenation?.[t3.firstWords[n5]];
    if (i5 === void 0) return 0;
    let a3 = H(t3, i5, n5, r5);
    return t3.offsets[r5] > 0 ? i5.hyphenWidths[a3] : i5.widths[a3];
  };
  var W = (e2, t3, n5, r5) => {
    let i5 = t3.lastWords[r5] - t3.firstWords[n5];
    return i5 === 0 && t3.offsets[n5] + t3.offsets[r5] > 0 ? U(e2, t3, n5, r5) : t3.endNaturals[r5] - t3.startNaturals[n5] + i5 * e2.space;
  };
  var G = (e2, t3, n5, r5) => (t3.lastWords[r5] === t3.firstWords[n5] && t3.offsets[n5] + t3.offsets[r5] > 0 ? ce(e2, t3, n5, r5) : t3.endCharacters[r5] - t3.startCharacters[n5]) + (t3.scripts === void 0 ? 0 : V(t3.scripts, n5, r5));
  var K = (e2, t3, n5) => {
    let r5 = -1 / 0;
    for (let i5 = 0; i5 < t3.lastBreak; i5++) t3.offsets[i5 + 1] > 0 || (r5 = Math.max(r5, W(e2, t3, i5, i5 + 1) - (t3.endSpaces[i5 + 1] - t3.startSpaces[i5]) * e2.space * n5.shrink - G(e2, t3, i5, i5 + 1) * n5.letterSpacing));
    return r5;
  };
  var ce = (e2, t3, n5, r5) => {
    let i5 = e2.hyphenation?.[t3.firstWords[n5]];
    return i5 === void 0 ? 0 : i5.characters[H(t3, i5, n5, r5)] + (t3.offsets[r5] > 0 ? 1 - t3.isExplicit[r5] : 0);
  };
  var q = (e2, t3, n5, r5) => {
    for (let i5 = 0; i5 < n5.lastBreak; i5++) {
      let a3 = n5.firstWords[i5], o3 = n5.offsets[i5] > 0;
      e2[i5] = Math.max((o3 ? 0 : t3.startHangs[a3]) * r5.hangQuotes, ((o3 ? t3.hyphenation?.[a3]?.startProtrusions?.[n5.parts[i5]] : t3.startProtrusions?.[a3]) ?? 0) * r5.protrusion);
    }
  };
  var J = (e2, t3, n5, r5) => {
    for (let i5 = 1; i5 <= n5.lastBreak; i5++) {
      let a3 = n5.lastWords[i5], o3 = n5.offsets[i5] > 0;
      e2[i5] = Math.max((o3 ? 0 : t3.endHangs[a3]) * r5.hangPunctuation, ((o3 ? t3.hyphenation?.[a3]?.hyphenProtrusion : t3.endProtrusions?.[a3]) ?? 0) * r5.protrusion);
    }
  };
  var Y = (e2, t3, n5) => {
    let r5 = e2.offsets[t3] > 0;
    return e2.offsets[n5] === 0 ? n5 === e2.lastBreak && r5 ? 200 : 0 : (e2.isExplicit[n5] === 0 ? 50 : 20) + (r5 ? 200 : 0);
  };
  var X = (t3, n5) => {
    let r5 = se(t3), i5 = r5.lastBreak, a3 = r5.firstWords, o3 = r5.lastWords, s3 = r5.offsets, c4 = r5.startNaturals, l4 = r5.endNaturals, u3 = r5.startCharacters, d3 = r5.endCharacters, f3 = r5.startSpaces, p3 = r5.endSpaces, m2 = r5.scripts, h3 = t3.space, g3 = A(i5 + 1, 4, 4, 0), _3 = g3.takeFloats(), v3 = g3.takeFloats();
    q(_3, t3, r5, n5), J(v3, t3, r5, n5);
    let y3 = T(), b3 = P(_3), E2 = re(t3, n5) && I(t3.hyphenation, n5) ? L(t3, r5, n5) : void 0, D2 = E2 !== void 0 && E2.isMonotone, ne2 = E2 !== void 0 && E2.isCapacityMonotone, R2 = (e2) => D2 && m2 === void 0 && K(t3, r5, n5) - P(v3) - b3 > e2 + 0.01, z2 = g3.takeInts(), B2 = g3.takeInts(), H2 = g3.takeInts(), X2 = g3.takeFloats(), le2 = g3.takeFloats(), Z2 = g3.takeInts(), Q = 0, $ = (e2, t4, a4, o4, c5, l5) => {
      let u4 = O(y3, a4, o4, c5, p3[t4] - f3[e2], v3[t4], _3[e2], t4 === i5, e2 > 0, h3, n5, l5);
      return s3[e2] + s3[t4] > 0 && (u4.demerits += Y(r5, e2, t4)), u4;
    }, ue = (e2, n6) => {
      let i6 = 0, a4 = 1, o4 = 0;
      for (let s4 = Q - 1; s4 >= 0; s4--) {
        let c5 = Z2[s4], l5 = $(o4, c5, k(e2, Q - 1 - s4), W(t3, r5, o4, c5), G(t3, r5, o4, c5), n6 !== `fit`);
        if (l5.demerits === 1 / 0 || n6 === `emergency` && l5.residual < -0.01) return 1 / 0;
        i6 = i6 + l5.demerits + (o4 > 0 && Math.abs(a4 - l5.fitness) > 1 ? 100 : 0), a4 = l5.fitness, o4 = c5;
      }
      return i6;
    }, de = (e2) => {
      Q = 0;
      for (let n6 = 0; n6 < i5; ) {
        let a4 = n6 + 1;
        for (; a4 < i5 && W(t3, r5, n6, a4 + 1) <= k(e2, Q); ) a4++;
        Z2[Q++] = a4, n6 = a4;
      }
      Z2.subarray(0, Q).reverse();
    }, fe = (e2) => {
      for (let a4 = 0; a4 < i5; ) {
        let o4 = k(e2, Q), s4 = a4 + 1, c5 = W(t3, r5, a4, s4);
        for (; s4 < i5; ) {
          let e3 = W(t3, r5, a4, s4 + 1);
          if (e3 > o4) {
            e3 - o4 < o4 - c5 && e3 - o4 <= (p3[s4 + 1] - f3[a4]) * h3 * n5.shrink + G(t3, r5, a4, s4 + 1) * n5.letterSpacing && s4++;
            break;
          }
          c5 = e3, s4++;
        }
        Z2[Q++] = s4, a4 = s4;
      }
      Z2.subarray(0, Q).reverse();
    }, pe;
    return (g4) => {
      n5.lineCount === `ragged` ? de(g4) : Q === 0 && fe(g4);
      let _4 = n5.lineCount === `ragged` ? Q : n5.lineCount ?? 0, y4 = _4 <= i5 ? _4 : 0, T2 = ee(g4, y4, i5, pe);
      pe = T2;
      let E3 = P(g4), O2 = F(g4), A2 = T2.costs, re2 = T2.previous, I2 = T2.stateCount, L2 = T2.lineCount, se2 = T2.openLineCount, K2 = 0, q2 = Q > 0 && (y4 === 0 || Q === y4), J2 = (e2) => {
        let _5 = e2 !== `fit`, y5 = !_5 && n5.mode === `balanced`, ee2 = y5 || e2 === `emergency`, N2 = q2 ? ue(g4, e2) * 1.000000001 : 1 / 0;
        A2.fill(1 / 0), A2[1] = 0;
        let P2 = 0, F2 = 1, R3 = 1;
        z2[0] = 0;
        for (let M2 = 1; M2 <= i5; M2++) {
          let K3 = y5 && M2 < i5, q3 = _5 && ne2 && L2 === 1 && M2 < i5, J3 = o3[M2], Y3 = l4[M2], Z3 = d3[M2], Q2 = p3[M2], ue2 = g4[0] + v3[M2] + b3;
          if (K3 && D2 || q3) for (; R3 < F2; ) {
            let e3 = z2[R3], i6 = J3 - a3[e3], o4 = i6 === 0 && s3[e3] + s3[M2] > 0, l5 = o4 ? ce(t3, r5, e3, M2) : Z3 - u3[e3];
            if (m2 !== void 0 && (l5 += V(m2, e3, M2)), S(h3, Q2 - f3[e3], o4 ? U(t3, r5, e3, M2) : Y3 - c4[e3] + i6 * h3, l5, O2, n5)) break;
            R3++;
          }
          else R3 = F2;
          for (let i6 = R3 - 1; i6 >= 0; i6--) {
            let o4 = z2[i6], l5 = J3 - a3[o4], d4 = l5 === 0 && s3[o4] + s3[M2] > 0, p4 = d4 ? U(t3, r5, o4, M2) : Y3 - c4[o4] + l5 * h3, v4 = d4 ? ce(t3, r5, o4, M2) : Z3 - u3[o4];
            if (m2 !== void 0 && (v4 += V(m2, o4, M2)), K3 && x(h3, Q2 - f3[o4], p4, v4, O2, n5)) continue;
            if (L2 === 1 && ee2 && i6 > 0 && D2 && p4 > ue2 && C(h3, Q2 - f3[o4], p4, v4, ue2, n5)) {
              P2++;
              break;
            }
            let y6, S2 = L2 > 1 ? Math.min(H2[o4], se2 - 1) : 0;
            for (let t4 = L2 > 1 ? B2[o4] : 0; t4 <= S2; t4++) {
              let n6 = o4 * I2 + t4 * 4;
              L2 > 1 && !j(A2, n6, 4) || ((y6 === void 0 || t4 < g4.length) && (y6 = $(o4, M2, k(g4, t4), p4, v4, _5), P2++), !(y6.demerits === 1 / 0 || e2 === `emergency` && y6.residual < -0.01) && te(A2, re2, n6, M2 * I2 + Math.min(t4 + 1, L2 - 1) * 4 + y6.fitness, y6, o4 > 0));
            }
            if (y6 === void 0 || i6 === 0 || !D2) continue;
            let w2 = oe(n5, y6, E3, b3);
            if (w2 > 0 && (ee2 || w2 > N2)) break;
            if (w2 > 0 && w2 >= ae(T2, o4, M2)) {
              if (L2 <= 2) break;
              i6 = 1;
            }
          }
          if (q3) {
            let e3 = 1 / 0;
            for (let t4 = F2 - 1; t4 >= R3; t4--) e3 = Math.min(e3, X2[z2[t4]]), le2[t4] = e3;
            for (let e4 = R3; e4 < F2; e4++) {
              let i6 = z2[e4], a4 = W(t3, r5, i6, M2), o4 = G(t3, r5, i6, M2), s4 = $(i6, M2, g4[0], a4, o4, true);
              if (P2++, te(A2, re2, i6 * I2, M2 * I2 + s4.fitness, s4, i6 > 0), e4 + 1 < F2 && le2[e4 + 1] + w(g4[0], a4, o4, p3[M2] - f3[i6], v3[M2], h3, n5) > (ie(A2, M2 * I2) + 100) * 1.000000001) break;
            }
          }
          if (L2 > 1) {
            let e3 = 0;
            for (; e3 < L2 && !j(A2, M2 * I2 + e3 * 4, 4); ) e3++;
            if (e3 < L2) {
              let t4 = L2 - 1;
              for (; !j(A2, M2 * I2 + t4 * 4, 4); ) t4--;
              B2[M2] = e3, H2[M2] = t4, z2[F2++] = M2;
            }
          } else {
            let e3 = ie(A2, M2 * I2);
            e3 < 1 / 0 && e3 <= N2 && (q3 && (X2[M2] = e3), z2[F2++] = M2);
          }
        }
        return K2 += P2, M(T2);
      }, Y2 = !J2(`fit`);
      if (Y2 && (R2(E3) || !J2(`emergency`)) && !J2(`overflow`)) throw new e(`Measurements are too large to score`);
      return Q = 0, N(T2, K2, (e2, n6, i6) => {
        Z2[Q++] = n6;
        let a4 = $(e2, n6, k(g4, i6), W(t3, r5, e2, n6), G(t3, r5, e2, n6), Y2);
        return a4.start = r5.firstWords[e2], a4.end = r5.lastWords[n6] + 1, a4.startOffset = r5.offsets[e2] > 0 ? r5.offsets[e2] : void 0, a4.endOffset = r5.offsets[n6] > 0 ? r5.offsets[n6] : void 0, a4.isHyphenated = r5.offsets[n6] > 0 && r5.isExplicit[n6] === 0, a4;
      });
    };
  };
  var le = (e2, t3, n5 = {}) => {
    let r5 = i(t3);
    return X(e2, a(n5))(r5);
  };

  // node_modules/fast-justify/dist/index.js
  var c2 = /[ \u00a0\u2007\u202f]/;
  var l2 = /[.,;:!?…’”'"»›«‹،؛؟]+$/u;
  var u2 = /^[“‘"'«‹»›„‚]/u;
  var d2 = (e2) => e2 === 32 || e2 === 9 || e2 === 10 || e2 === 12 || e2 === 13;
  var f2 = (e2) => l(e2) || e2 >= 48 && e2 <= 57;
  var p2 = (e2, t3) => {
    let n5 = e2.charCodeAt(t3);
    if (n5 !== 45 && n5 !== 8208) return false;
    let r5 = e2.charCodeAt(t3 - 1), i5 = e2.charCodeAt(t3 + 1);
    return (r5 < 128 ? f2(r5) : (/* @__PURE__ */ RegExp(`[\\p{L}\\p{N}]$`, `u`)).test(e2.slice(Math.max(0, t3 - 2), t3))) && (i5 < 128 ? f2(i5) : (/* @__PURE__ */ RegExp(`^[\\p{L}\\p{N}]`, `u`)).test(e2.slice(t3 + 1, t3 + 3)));
  };
  var m = (e2, t3) => {
    let n5 = 0;
    for (let r5 = e2.indexOf(t3); r5 >= 0; r5 = e2.indexOf(t3, r5 + 1)) n5++;
    return n5;
  };
  var h2 = (e2, t3, n5) => {
    let r5 = e2.includes(`-`) || e2.includes(`\u2010`), i5 = e2.includes(`\xAD`);
    if (!(r5 || i5) || c2.test(e2)) return [];
    let a3 = [];
    for (let i6 = 1; r5 && i6 < e2.length - 1; i6++) p2(e2, i6) && n5(t3 + i6 + 1) && a3.push(i6 + 1);
    for (let r6 = 1; i5 && r6 < e2.length - 1; r6++) e2[r6] === `\xAD` && n5(t3 + r6 + 1) && a3.push(r6 + 1);
    return r5 && i5 ? a3.sort((e3, t4) => e3 - t4) : a3;
  };
  var g2 = (t3, n5) => {
    let i5 = /* @__PURE__ */ new Map();
    return (a3) => {
      let o3 = i5.get(a3);
      if (o3 === void 0) {
        if (o3 = t3(a3), !r(o3)) throw new e(n5);
        i5.set(a3, o3);
      }
      return o3;
    };
  };
  var _2 = (e2, t3, n5, r5, i5) => {
    let a3 = t3.length, o3 = new Float64Array(a3 * a3), s3 = new Float64Array(a3 * a3), c4 = new Float64Array(a3 * a3), l4 = t3.map((e3) => n5.has(e3));
    for (let n6 = 0; n6 < a3 - 1; n6++) for (let u3 = n6 + 1; u3 < a3; u3++) {
      let d3 = n6 * a3 + u3;
      o3[d3] = n6 === 0 && u3 === a3 - 1 ? e2 : i5(t3[n6], t3[u3], false), u3 < a3 - 1 && (s3[d3] = l4[u3] ? o3[d3] : i5(t3[n6], t3[u3], true)), c4[d3] = r5[t3[u3]] - r5[t3[n6]];
    }
    return { offsets: t3, widths: o3, hyphenWidths: s3, characters: c4, startProtrusions: void 0, hyphenProtrusion: void 0, isExplicit: l4.includes(true) ? l4 : void 0 };
  };
  var v2 = (t3, n5, i5) => {
    let a3 = t3.map((e2) => e2.text).join(``), o3 = new Int32Array(t3.length), s3, c4 = 0;
    for (let n6 = 0; n6 < t3.length; n6++) {
      let i6 = t3[n6], l5 = c4;
      if (c4 += i6.text.length, o3[n6] = c4, i6.kind !== `unbreakable`) {
        if (i6.startEdge !== void 0 || i6.endEdge !== void 0) throw new e(`Only an unbreakable run can have edges`);
        continue;
      }
      let u4 = i6.startEdge ?? 0, f4 = i6.endEdge ?? 0;
      if (!r(u4) || !r(f4)) throw new e(`Run edges must be finite and nonnegative`);
      if (u4 > 0 && (i6.text.length === 0 || d2(i6.text.charCodeAt(0))) || f4 > 0 && (i6.text.length === 0 || d2(i6.text.charCodeAt(i6.text.length - 1)))) throw new e(`A run's edges must sit on text, not on a space`);
      s3 ??= new Int32Array(a3.length);
      let p4 = l5, m2 = c4 - 1;
      for (; p4 <= m2 && d2(a3.charCodeAt(p4)); ) p4++;
      for (; m2 >= p4 && d2(a3.charCodeAt(m2)); ) m2--;
      for (let t4 = p4; t4 <= m2; t4++) {
        let r5 = a3.charCodeAt(t4);
        if (d2(r5) && (r5 !== 32 || d2(a3.charCodeAt(t4 + 1)))) throw new e(`An unbreakable run can only separate its words with single spaces`);
        s3[t4] = n6 + 1;
      }
    }
    let l4 = (e2) => s3 === void 0 || s3[e2 - 1] === 0 || s3[e2 - 1] !== s3[e2], u3 = /* @__PURE__ */ new Map(), f3 = (e2, t4) => {
      let r5 = u3.get(t4);
      return r5 === void 0 && (r5 = g2((e3) => n5(e3, t4), i5), u3.set(t4, r5)), r5(e2);
    }, p3 = (e2) => {
      let n6 = 0, r5 = t3.length - 1;
      for (; n6 < r5; ) {
        let t4 = n6 + r5 >> 1;
        o3[t4] > e2 ? r5 = t4 : n6 = t4 + 1;
      }
      return n6;
    };
    return { text: a3, runEnds: o3, joinedRuns: s3, getRunIndex: p3, isBreakableAt: l4, measurePiece: f3, measureSource: (e2, n6, r5) => {
      let i6 = p3(e2), s4 = 0, c5 = i6 > 0 ? o3[i6 - 1] : 0;
      for (let l5 = i6; c5 < n6; l5++) {
        let i7 = Math.max(e2, c5), u4 = Math.min(n6, o3[l5]);
        i7 < u4 && (s4 += f3(`${a3.slice(i7, u4)}${r5 && u4 === n6 ? `-` : ``}`, t3[l5].style), i7 === c5 && (s4 += t3[l5].startEdge ?? 0), u4 === o3[l5] && (s4 += t3[l5].endEdge ?? 0)), c5 = o3[l5];
      }
      return s4;
    } };
  };
  var y2 = (t3, r5) => {
    let i5 = typeof t3 == `string` ? [{ text: t3 }] : t3, a3 = v2(i5, r5, `Invalid measured word width`), o3 = a3.text, s3 = a3.runEnds, c4 = a3.measureSource, p3 = [], g3 = [], y3 = a3.joinedRuns;
    for (let e2 = 0; e2 < o3.length; e2++) {
      if (d2(o3.charCodeAt(e2))) continue;
      let t4 = e2;
      for (; e2 < o3.length && (!d2(o3.charCodeAt(e2)) || y3 !== void 0 && y3[e2] > 0); ) e2++;
      p3.push(o3.slice(t4, e2)), g3.push(t4);
    }
    let b3 = new Float64Array(p3.length + 1), x2 = new Float64Array(p3.length + 1), S2 = new Float64Array(p3.length), C2 = new Float64Array(p3.length), w2 = p(p3), T2 = 0, E2 = (e2) => {
      let t4 = p3.length > 1 ? g3[e2] + p3[e2].length : 0;
      for (; T2 < i5.length - 1 && s3[T2] <= t4; ) T2++;
      return a3.measurePiece(` `, s3[T2] > t4 ? i5[T2].style : void 0);
    }, D2 = E2(0);
    if (D2 <= 0) throw new e(`Space width must be positive`);
    let O2, k2, A2;
    for (let e2 = 0; e2 < p3.length; e2++) {
      let t4 = p3[e2], n5 = g3[e2], r6 = n5 + t4.length, o4 = c4(n5, r6, false), s4 = f2(t4.charCodeAt(0)) ? `` : u2.exec(t4)?.[0] ?? ``, d3 = f2(t4.charCodeAt(t4.length - 1)) ? void 0 : l2.exec(t4.slice(s4.length))?.[0];
      d3 && (S2[e2] = Math.min(o4, c4(r6 - d3.length, r6, false))), s4 && (C2[e2] = Math.min(o4, c4(n5, n5 + s4.length, false))), b3[e2 + 1] = b3[e2] + o4;
      let v3 = e2 > 0 && i5.length > 1 ? E2(e2 - 1) : D2;
      (O2 !== void 0 || v3 !== D2) && (O2 ??= new Float64Array(p3.length), O2[e2] = O2[e2 - 1] + v3 - D2);
      let T3 = m(t4, `\xA0`) + (y3 === void 0 ? 0 : m(t4, ` `));
      (k2 !== void 0 || T3 > 0) && (k2 ??= new Float64Array(p3.length + 1), k2[e2 + 1] = k2[e2] + T3);
      let j2 = h2(t4, n5, a3.isBreakableAt), M2 = j2.length > 0 ? new Float64Array(t4.length + 1) : void 0;
      x2[e2 + 1] = x2[e2] + w2.count(M2), M2 !== void 0 && (A2 ??= Array.from({ length: p3.length }), A2[e2] = _2(o4, [0, ...j2, t4.length], new Set(j2.filter((e3) => t4[e3 - 1] !== `\xAD`)), M2, (e3, t5, r7) => c4(n5 + e3, n5 + t5, r7)));
    }
    if (!Number.isFinite(b3[p3.length])) throw new e(`Paragraph width must be finite`);
    return { words: p3, widths: b3, characters: x2, endHangs: S2, startHangs: C2, startProtrusions: void 0, endProtrusions: void 0, kerning: void 0, spaceDeltas: O2, noBreakSpaces: k2, space: D2, starts: g3, runs: i5, hyphenation: A2, scripts: w2.getScripts(), leadingMarks: w2.getLeadingMarks() };
  };
  var b2 = (t3, r5, i5) => {
    if (t3.startProtrusions !== void 0) throw new e(`Add hyphenation before optical margins`);
    let a3 = p(t3.words), o3 = t3.runs, s3 = t3.starts, l4 = v2(o3 ?? [], i5, `Invalid measured fragment width`), u3 = t3.words.map((n5, i6) => {
      let u4 = t3.hyphenation?.[i6], d3 = c2.test(n5) || n5.includes(`\xAD`) ? [n5] : r5(n5, i6), f3 = 0;
      for (let e2 = 0; e2 < d3.length && f3 >= 0; e2++) {
        let t4 = d3[e2];
        f3 = t4.length > 0 && n5.startsWith(t4, f3) ? f3 + t4.length : -1;
      }
      if (f3 !== n5.length) throw new e(`Hyphenation must partition the source word`);
      let p3 = d3.length > 1 ? new Float64Array(n5.length + 1) : void 0;
      if (a3.count(p3), p3 === void 0) return u4;
      let m2 = [0], h3 = 0;
      for (let e2 of d3) h3 += e2.length, (s3 === void 0 || l4.isBreakableAt(s3[i6] + h3)) && m2.push(h3);
      if (m2.length === 2) return u4;
      if (m2.some((e2) => Number.isNaN(p3[e2]))) throw new e(`Hyphenation must not split a grapheme`);
      let g3 = new Set(u4?.offsets.filter((e2, t4) => u4.isExplicit?.[t4]) ?? []);
      return _2(t3.widths[i6 + 1] - t3.widths[i6], g3.size === 0 ? m2 : [.../* @__PURE__ */ new Set([...m2, ...g3])].sort((e2, t4) => e2 - t4), g3, p3, (e2, t4, r6) => o3 === void 0 || s3 === void 0 ? l4.measurePiece(`${n5.slice(e2, t4)}${r6 ? `-` : ``}`, void 0) : l4.measureSource(s3[i6] + e2, s3[i6] + t4, r6));
    });
    return { ...t3, hyphenation: u3 };
  };

  // node_modules/fast-justify/dist/hyphenator.js
  var t2 = /^(["'([{\u2018\u201a-\u201c\u201e\u201f]*)([A-Za-z][A-Za-z'\-\u2010\u2019]*?)([!-#%-*,-/:;?@[-\]_{}\u2010-\u2027]*)$/;
  var n2 = (e2) => e2 === 45 || e2 === 8208;
  var r2 = (e2) => n2(e2) || e2 === 39 || e2 === 8217;
  var i2 = (e2) => {
    for (let t3 = 0; t3 < e2.length; t3++) {
      let n5 = e2.charCodeAt(t3);
      if (n5 >= 128 && (n5 < 8208 || n5 > 8231)) return false;
    }
    return true;
  };
  var a2 = (e2) => {
    let t3 = [], n5 = 0;
    for (let r5 of e2.split(`-`).slice(0, -1)) n5 += r5.length, t3.push(n5);
    return t3;
  };
  var o2 = (e2) => {
    let t3 = e2.trie, n5 = e2.letters, r5 = /* @__PURE__ */ new Uint8Array(65536);
    for (let e3 = 0; e3 < n5.length; e3++) {
      let t4 = n5[e3].toUpperCase();
      r5[n5.charCodeAt(e3)] = e3 + 1, t4.length === 1 && (r5[t4.charCodeAt(0)] = e3 + 1);
    }
    let i5 = n5.length + 1, a3 = t3.length + 1, o3 = new Int16Array(a3 * i5), s3 = new Int32Array(a3).fill(-1), c4 = new Int16Array(a3), l4 = 1, u3 = 0, d3 = 0;
    for (; d3 < t3.length; ) {
      let e3 = t3.charCodeAt(d3) - 48, n6 = d3 + 2 + t3.charCodeAt(d3 + 1) - 48;
      for (d3 += 2; d3 < n6; d3++) {
        let n7 = l4++;
        o3[c4[e3] * i5 + r5[t3.charCodeAt(d3)]] = n7, e3++, c4[e3] = n7;
      }
      s3[c4[e3]] = u3, u3 += e3 + 1;
    }
    return { symbols: r5, symbolCount: i5, children: o3.slice(0, l4 * i5), valueStarts: s3.slice(0, l4), values: e2.values };
  };
  var s2 = (e2, t3) => {
    let n5 = e2.symbols, r5 = e2.symbolCount, i5 = e2.children, a3 = e2.valueStarts, o3 = e2.values, s3 = t3.length + 2, c4 = new Uint8Array(s3 + 1);
    for (let e3 = 0; e3 < s3; e3++) {
      let l5 = 0;
      for (let u3 = e3; u3 < s3; u3++) {
        let d3 = u3 === 0 || u3 === s3 - 1 ? 46 : t3.charCodeAt(u3 - 1);
        if (l5 = i5[l5 * r5 + n5[d3]], l5 === 0) break;
        let f3 = a3[l5];
        if (!(f3 < 0)) for (let t4 = 0; t4 <= u3 - e3 + 1; t4++) c4[e3 + t4] = Math.max(c4[e3 + t4], o3.charCodeAt(f3 + t4) - 48);
      }
    }
    let l4 = [];
    for (let e3 = 1; e3 < t3.length; e3++) c4[e3 + 1] % 2 == 1 && l4.push(e3);
    return l4;
  };
  var c3 = (e2) => ({ trie: o2(e2), exceptions: new Map(e2.exceptions.match(/\S+/g)?.map((e3) => [e3.replace(/-/g, ``), a2(e3)])), plainWord: e2.plainWord });
  var l3 = (a3, o3) => {
    let c4 = o3.minWordLength, l4 = o3.minLeft, u3 = o3.minRight;
    if (![c4, l4, u3].every((e2) => Number.isInteger(e2) && e2 >= 1)) throw new e(`Hyphenation limits must be positive integers`);
    let d3;
    return (e2) => {
      let o4 = i2(e2) ? t2.exec(e2) : (d3 ??= /* @__PURE__ */ RegExp(`^([\\p{Ps}\\p{Pi}"'\xBF\xA1]*)(\\p{L}[\\p{L}'\u2019\\-\\u2010]*?)(\\p{P}*)$`, `u`)).exec(e2);
      if (!o4) return [e2];
      let f3 = [], p3 = o4[1].length, m2 = p3 + o4[2].length, h3 = p3;
      for (let t3 = p3; t3 <= m2; t3++) if (!(t3 < m2 && !r2(e2.charCodeAt(t3)))) {
        if (t3 > h3 && h3 > p3 && n2(e2.charCodeAt(h3 - 1)) && !r2(e2.charCodeAt(h3 - 2)) && f3.push(h3), t3 - h3 >= c4) {
          let n5 = e2.slice(h3, t3);
          if (a3.plainWord.test(n5)) {
            let e3 = a3.exceptions.get(n5.toLowerCase()) ?? s2(a3.trie, n5);
            for (let t4 = 0; t4 < e3.length; t4++) {
              let r5 = e3[t4];
              r5 >= l4 && r5 <= n5.length - u3 && f3.push(h3 + r5);
            }
          }
        }
        h3 = t3 + 1;
      }
      return f3.length === 0 ? [e2] : [0, ...f3].map((t3, n5) => e2.slice(t3, f3[n5] ?? e2.length));
    };
  };

  // node_modules/fast-justify/dist/english.js
  var n3 = c3({ trie: `04.ach24dder22ft22lt23mat22nc31g32im31t41e42is22rs33tie41y22sc31p31s33ter23tom22ud22vi22wn13bag32na32se22er41a32sm42to22ri24utti15campe32nc33pab33rol31t23ela21h34illi21i32tr22oe33ngr31r43ner15demoi31o32ra41i52va32sc25ictio22ot23riv22uc32mb15earth32si21b22er21g22ld32em23nam31g31s24quit23rri21s24thyl21u33ler21v35ersib22ye13fes25ormer12ga33som21e32nt32og42me41t22ia31b22or15handi41k21e32mo32pa33roe51i31s31t22ib32er24oney41o31v13idl32ol22mm33pin21n32ci31e31k31s32ut22rr22si13jur15kilni24orte14lacy31m33ter41h21e32ge34ices31n31p31v22ig41a31n31o31t14maga32lo32na33rti21e33gal32rc34tala42er24imic31s43ers42ti23one32ro23uta51b14neof22ic24oeth33nem12od31d23fte24rato31c31d31t21s32tl22th22ut15pedal32te42it22ie32on31t24olys34stam24ream41m13rac32nt35tiona34veno22ee41c33mit31s43tat22ig32tu22oq32st32wd22ud14scie23elf41l32mi51c51d51p51r51s51v31n33rie21h21i32ng24phin33ino21t33abl21y12ta35pestr21e34legr33nan21h21i31l32mo32ng41k23ona31p41i42og31q32us25ribut13una42tt32ce33der31e42rr31k31o31u21p22re22sa15vende32ra24icar14webl23ili12ye03ab.22al31n21e32rd22ia33tab23lat24olic51z21r32og22ul14cabl31r41d41o23eou31r23het21i31e31n31o23rob23tif22ul31m11d23din23er.21i31a32ca32er31o31t31u22le22ow23ran22su21u31c31m12er32ie11f21f33ish13gab31n23ell31o31u21i21l21n21o31g32ni23uer31l21y12ha21e21l21o11i21a22c.22ly21n32in31o23ten11j13ken13lab31d31r22di21e32nd42ti31o21i32a.31e23lev32ic21m23og.22y.31s41t31t31z12ma31b31g32ra32sc33tis41o25entab32ra22ic31f32ly31n41o21o31n32ri23pen11n23age32ly51s31r41c41i32ti21d32es32is31l32ow22ee31n33st.31u21g32ie31l22ic32es31f32me41i32ne31o31p32sh31t31u23kli23niz21o32ac31t41h22sa32co32gr31n31p41o31t32ur31v23tal32id41e41n42re31o31r31w22ua31l31r11o13par31t25eable32ro23her31i24illa61r31n32ta41u21l22oc32la32ri32st23ses21u13que11r23act32de42is31l34mete32ng31p31t42io51v31u31v31w23bal24chan42et24dine31r23eas31e32nt32ss22fi31l21i32al41n32et31m33nat31o31z22mi22od32ni31o21p21q25range31e22sa31h12s.22ab32nt22hi23ia.31b31c31t22ki21l22oc22ph22sh23ten31r23ura26ymptot12ta32bl31c32lo31p22ec41h32go32n.32ra41n51a32st31v21h32em41n43ros31o41m22i.31a31b31c31f34onar32tu22og31m42iz31p31s21r32op22sk23tag31e42s.31h21u31a31e31l32ra21y12ub22gh42tl31u21l32if22nd21r23sib23ten31h12va31g31n23eno32ra41n41y21i32er31g32ou22oc31r13way21i22ly21s13xic31d13yal21e21s14zier22zi03ba.25cker.24dger22ge22la24ndag31e31i23rbi32ia34onie23ssi21t32hy21z11b21e31r23ina31t11d12e.22ak31t21d31a31e31i22gi31u21l31i31o21m23nig31u21s31p32tr21t32iz31r31w23vie21w22yo11f11h12ib21d32if21e31n31r21f21l32iz33lab23nar31d32et23ogr31m32rb41h31u21t32io42ve31r32ua31z11j11k11l23and32th22e.31n32sp23ind31s21o32nd23unt11m11n22eg12od31i21e23lic23mbi22na41t21o22r.31a31d31e31i32no21s22ta31h31o32ul23und11p13rit23oth23usq11s22or11t21l21o21r15uffer22ga22li22mi21n32ti22re23sie51r51s32se43ing31t22ta33ed.32io31o33ted11v11w12y.21s02ca23bin31l22ch23dem41n21g21h23lat32la42in31o22nd31e32ic41s41z32ty31y23per23rom24ster42ig31y23tas31h32iv23val11c22ha22ia24ompa31n32ut12e.22d.32en21i22l.31l21n31c31e31i31t21p23ram22sa32si51b31t21t31a21w11h21.22ab33nic51s21e32ap31d32lo32mi32ne32r.41s24ievo31n42e.52ss41i31o31t31z21o22s.32hu22ti11i21a31b31r21c22er24fic.23gar21i22la31i21m21n31a41t32em31g41.31o31q22on22pe31h32ic23sta41i21t32iz21z11k21i11l22ar44atio41e23ear31m22ic31m21y11n11o22ag21e21g31r21i32nc22li31o41r23mer22na31e31g31t22pa33hon32ic31l22rb32on22se24usti21v31e22wa22ze31i11q14rast32t.42ic23eat31d32ta31v21i31f31n31s32ti51e24ocod33eco32pl41o32se22ud11s11t22ab32ng41t21e31r23icu32mi25romec22ur21w12ud21f21i32ty22li33tis41u22ma31e31i21n22pi31y23rab43nce32ia21s32si21t32ie41v31r11y12ze02da21.21b22ch21f21g24lone21m22ng22rd31k31y21t32ab32iv31o21v31e21y11b11c11d22ab22ib12e.22af33ls.23bit32on23can32il33lar43ina32om21d22e.26finiti22if23lie41q31o21m31.32ic51.41l33ons41r41s21n32ar31o33tif31u21p31a31i31u21q22rh31m33niz31s21s31.31c32ic31o32ti41r31u21t32ic31o21v32il21y11f12ga22et21i21y11h12i.21a31b24caid41m31e31t21d22en21f33fra22ge24lato25methy21n31a32e.31i41z21o31g22pl21r31e41n41r32ti21s31i31t22ti21v11j11k12la22e.32ad31d32s.41s22ie21o21u21y11m11n11o21.22de21e21f21g22la31i32or23miz23nat31i22od22pp21r21s22ut21v24word21x11p11r24agon31i21e32ar31n42al22ib33fta31l34pleg24omed31p31w24upli21y11s21p21w21y13tab21h11u21a32l.21c31a32er32t.41s22el21g22le23mbe21n24opol21p31e11v11w11y21n22se31p03eab22ct21d32ie22ge41r21l32er32ou23mer22nd33ies22ra31c32es32ic41l31k31t41e22sp31s31t21t32en32hi32if31u21v32en31i31o11b23el.41s31n22it21r13cad32nc22ca21e33ssa23has21i31b35ficat51e41y31m31t41e23lam32us22ol32mm42pe32nc31r41a41o21r32em23tan31e21u31l41a12da21d22er31s22gl21i31a31b32ca31m31t31z21o31l31n22ri22ul43ing41o12ec22di21f22li31y21m22na21p21s31t22ty21x11f23ere21f22ic41i31l32ne43ite31t24ores24use.13gal22er22ib31c32ng31t21n22o.31s22ul31r21y11h22er11i21c21d21g31l22mb22nf31g32st22rd22te31h31y11j22ud41i13kin22la12la31.31c32nd33tiv31w32xa22ea33bra31c31d32ga31n31r31s21f21i32be32c.41a32er33gib31m32ng31o31s41h33tis31v22la41b31o22oa31c31g32p.22sh22ta22ud31g13mac31g31n41a21b21e31l31t23ica31e33gra31n41e41i31s41h41s31z23niz22og33nio22pi22ul41a31n21y14namo32nt24cher23dic41x22ea31e31m32ro32si41t32tr31w23ics31e31l31o32sh31t31u31z21n21o31g31s31v22sw24tage33hes22ua31f22y.21z12of21g33rap21i21l23par21r31e32ol21s21t31o22ut21w12pa31i32nc22el32nt35titio22he25ineph22li21o23rec51a41d41h31o41b22sh23tib22ut41a11q23uil41s12ra31b32nd31r33ti.21b31l22ch41e22e.32al32co32in32l.32mo32na42ce41e41t31q32ss41t31t21h21i31a42n.32ck32en41r32ne31o31t31u31v41a21m23nis41t41z31o21o31b31c31r31u21s32et23ter31l31w21u31t23wau12sa33ge.51s21c31a41n31r31u21e31c41r32nc33rt.51s42va21h31a32en21i31c31d42en33gna31m31n33ste31u23kin22mi22ol41u31n41a21p33aci32er33ira32re21s32ib23tan32ig41m31o41n31r41o42uc22ur41r21w13tab23end31o23hod35ylene22ic32de31n41o31r33tio51v21n23ona22ra31e32ic41f32og41s22ua22ym21z11u24clid21n21p22ro21s22te32il31r13vap31s41t22ea32ll41o32ng41i31r41b21i31d31l31n31v22oc21u12wa31g22ee21h22il32ng31t12xp12yc22e.21s02fa22bl31r22ce21g22in23lle22ma32is21r32th22ta32he31o23ult11b11d12e.22as32th21b33rua22ca31t21d22li22mo22nd41e21r33mio31r21v11f22es22ie32n.31s22ly21y11h11i21a22c.32al41n42te32en41r31h31i41a41e31s31u23del23ght22li33lin31y21n31a31d31e31g31n23sti25tted.11l24agel23ess22in23ore34wer.23uor21y11m11n11o21n32de31t21r32at41y32et31i32ta21s11p13rat22ea32sc21i31l22ol11s11t21o21y11u22el21g23min22ne22ri22si31s22ta11y02ga21f22l.31i31o21m32et31o23nis41z51a31o22rn22ss22th32iv21z11b11d12e.21d22ez23lin41s41z31y21n32at33cy.32iz31o31y21o31d31m22ry22si22th33ic.31o31y21v11g21e31r22lu21o13hin23out22to32we12i.21a31r21c32ia31o22en32s.21l23men22n.32ge31s21o21r31l22sl21u21v21z11l21a32di31s21e32ad22ib31g32sh21o33bin31r11m21y12na31.31c25etism41t21i31n31o21o32mo31n32r.43esp11o21.21b21e21g22is21n31a32do31i42za21o23riz32ou22s.21v11p11r23ada31i31n33ph.52er71.52ic51y31y22en33ss.23iev31t21o22uf11s22te12th12ua32rd21e22it21n21s21t32an11w11y21n22ra04habl22ch22em31t22gu23irs22la41m21m23nci41y32d.31g42er41o32iz31k32te24parr31l31t23ran41s31d41e32le33pen33ter22ss23tch22un21z31a11b13ead31r23can41t21d31o22li33lis41y31o22mp21n31a41t22or21p22ra41p32ba32ea31n32ou31y21s31p21t32ed21u22xa11f11h13ian22co22gh21l23mer22na23one21p33ela22rl31o31p31r23sel31s25tesid33her21v11k11l22an21o32ri11m22et11n23auz14odiz31s21g31e23lar31e22ma31e22na31y22od31n23rat33ic.41s32te31u22se41n31p22us41e23vel11p11r22ee24oniz32po11s21h13tar22en32ou31s21y12ug23min23nke31t22st21t11w23art13ype31h34otha21s02ia21l21m33ete21n31c31i31t22pe22ss23tiv33ric31u12be32ra41t22ia31n32t.41e21l31i21o21r31i22un13cam31p31r41.41a31s31y22cu22eo21h21i31d32na31p41a22ly22oc21r31a31y22te31u41a23ula31m31o31r11d22ai32nc21d23eal31s21i32an41r31e31o41s41u31t31u22le22om31w21r21u31o11e22de22ga22ld22na31e31n32ti22r.22sc31t21t12f.24acet23ero23fen31r23ic.31e21l21t11g22ab23era23hti21i31b31l31n31t21l23nit52er21o31r31t22re22ui31r11h11i11j21k11k12la31b32de31m32ra22eg31r31v21f21i31a31b31o32st31t31z23lab21n22oq22ty22ur21v13mag41e32ry25entar31t21i32da32le32ni31t22ni22on24peda21u32la12n.22au31v23cel41r21d34ling21e31e33rar32ss24fras22ga31e41n31i34ling31o31u21i31.31a31o31s33te.53ly.42io41y21k21l21n21o31c31s31t21s31e33ura22t.31h21u31s21y11o21.22ge31r21l21m23nat33ery31i22ph22ri21s22th31i31o22ur11p21e24hras21i31c22re22ul13qua32ef32id41t11r21a31b31c22de23ede31f31l31s22gi21i32de31s32tu31z23min22og32n.25revoc22ul12s.22ag31r31s21c31h21e31r21f23han32on41p22ib31d31s33tiv21k23lan22ms21o33mer21p31i31y21s32al32en41s23ta.31e31i32ly33ral21u31s13ta.32bi31g31m31n31t21e32ra41i31s43ima21h32il21i31a31c41a41k31g32ll31m35nerar31o31s41m22om31n23ram31y21t23uat31d31l22z.11u11v23ell32n.32r.42s.23il.31o31t23ore41o31t11w12xo11y13zar21i23ont02ja22cq23nua21p34anes11e23rem31s24stie41y21w12op13udg03ka.21b21g22is21l11b12ed21e21g22li42ng22nd21r21s32t.22ty11f11h11i21.21c22ll31o21m22n.32de33ess43tic31g21p21s31h11k11l22ey21y11m13nes21o12or22sh21u24vian13ron11s21c22ha21l21y11t11w05labic31o22ci41e22de31y22gn25iness22mo22nd41l32et32te24rcen31g31i22se23tan33eli32iv21v31a11b22in11c21e23hai33ild21i11d21e32re41i21i31s21r31i12ea34der.32sa22bi24ctab22ft22g.35endre31g23mat52ic22n.31c32e.33oid31t22ph31r23rab31e31g31i31o21s32co31q31s41.22va33er.51a51s21y31e11f21r11g21a31r22es21o11h13iag31m33riz31s32to22bi23cio32or31s32t.31u31y22da32er31i23fer31f31l24gate31h32ra21k21l23mbl31i31o31p22na31e41a31i33ker22og21q22sp21t31.33hog33ica51s23ver21z11j12ka31l31t11l22aw21e31a31c31g31l31n31t22fl21i31n41a32sh21o33qui32ut31w11m22et23ing22od31n43ell11n12o.25aded.52r.23bal33oto22ci21f24ges.32ic31o31u23mer22ng31i41z22od23pe.31i31m22ra42to32ie32ou22s.32et35ophiz61y31t22ta23und31t21v11p22ab22ha31i23ing31t21l21r11r11s21c21e22ie11t22ag32ne21e31a31n32ra22hi42ly24ies.31s21r21u32ra12ua22br22ch31i22en31p21f22id22ma34bia.31i32n.42ia24nker21o31r21p22ss32te21t13ven31t11w11y21a21b24gami22me22no21s31e33tyr02ma21b22ca34hine31l23gin31n21h22id23lap31d32ig41n32li32ty22n.32ia41s41z33usc21p33hro24rgin34ine.41z32ly31v23sce31e31t22te31h32is42za11b22at22il32ng31v11c12e.21d31.32ia41c52in41e42oc31y21g33ran23lon31t21m31o21n31.31a41c32de31e31i31s41u31t41e22on23rsa21s32ti22ta41l31e32hi31r42ic51e41y21v11f11h12i.21a22da41b31g21g23lia41e42ta31l42ag43ili22na31d32ee32gl51i51y33is.31t31u43ter62st22ot21s33er.31l32ti42ry22th21z11k11l11m22ab32ry11n21a22in21o11o22cr42at62iz21d24elas22go22is41e21k23lec42st22me23net42yl32ge32ia42sm51t41z33och42en41l41s32y.21r32a.34onis21s32ey31p22th42et22uf31s42in21v11p23ara51b41i22et23has21i31a32es31n31r31s23ori34site32us31v22tr21y11r11s21h33ack21i11t11u23dro23lar31t41i51u21m21n21p21u11w02na21b31u22c.31a31t24ger.21k22li41a31t23mit21n32ci32it31k22rc43hs.31e31i31l31m21s31c32ti21t32al34omiz21u32se31t22ve11b13car23es.22ha32eo42st32il41s22in31t24oura21r21u13dai31n21e33st.22ib33eck31f31t31z23thr22uc31r22we12e.22ar21b33ack31u21c31k21d23gat52iv31e22la32iz22mi31o21n31e21o22po21q21r32ab41r31e31i31r21s31.32ki31p31t31w23tic21v31e21w11f26inites13gab22el32ne51s32re41i22ha31o22ib31n31t22la22ov22sh32pr21u31m21y11h21a31b21e12ia31n41.31p22ba31l21d31i22er22fi43cat22gr21k21m32iz21n32e.31g21o22s.32ta21t31h32io32or31r11j11k23ero31t22in21l23rup11l23ess11m21e31t11n21e23ial31v13obl41e25ceros31l21d21e21g31e23isi22li34ogis23mal33eno32ic42st41z31o31y21n32ag32eq31i42so41z21p33oli52y.23rab42ry22sc31e31t22ta21u31n23vel42mb22wl11p21i23rec11q11r21u11s22ab32ti21c33eiv21e31s22id31g21l21m32oo22oc22pe31i24tabl11t22ab23ers21i31b32er31f32ne41g31p23rep34olli21s23ume12ua21d22en23ffe22in31t21m31e31i21n21o22tr11v11w12ym21p11z21a02oa21d23les22rd22se32te22ti13bab31r22el21i31n41g23lig21r22ul12ce21h32as32et22if31l23lam22od23rac43tiz31e32it24tora23ula32re14dded24elli22ic31o33tic21o31r24uct.51s12el22ng21r32st22ta21v12fi32te41t13gar33tiv41o21e32ne31o31r22ie31s31t21l31y23niz22ro22ui21y31n11h22ab11i23ces23der22ff21g23let22ng33ter22sm32on33ten23ter11j11k22en32st22ie12la31n32ss21d31e22er32sc43ter31t22fi21i31a32ce32d.31f34gopo31l32ng31o32s.41h32te42io31v23lie24ogiz33nom31r22pl21t22ub32me31n31s21v21y13mah31l33tiz22be31l21e33cha32na33rse31t42ry22ia32c.41a31d31n41i24mend23oge31n22pi32ro11n21a31c31n21c32il21d31o22en32st22gu22ic31o31s31u23key23odi33mic41y33rma33ton31u21s32pi52ra31u23ten31i41f22um22va11o22de31i21k22pi22rd22st12pa22ed31r41a51g21h32an32er23ing33sm.31t22on32si21r21u21y11q12ra31.31g33liz33nge22ea41l31i32sh42t.31w22gu22ia32ca31l31n31o32ty31u22mi22ne22of32ug22pe22rh22se41n31t23thi44onit42ri41y35ively31y22um21y13sal21c31e32op51i31r22ie33tiv41o41y31u21l21o22pa33her31o22ta42ti32il41t13tan24eleg32r.41s31s43ter52or21h33eos42si31i23ic.41a41e31f31s22os11u24bado31l23chi22et21l24ncer31d21v13ven33rne41s41t24ian.31s32ti22ol14wder22el32st21i22ni21o15xidic12ya02pa22ca31e31t21d23gan41t21i31n21l33mat22na32el32ty31y21p31u24rabl42ge52ra42le41m51e32di31e41l31i41s22te41r33hic41y33ric21v21y11b11d12e.21a32rl21c21d31e31i41a41c21e31d31v21k22la32ie23nan31c32th22on23ra.42bl41g31i42st33mal41e31n31o32ti31u31v21t32en32iz11f11g12h.23ari23eno31r32s.22ic31e34lant53tel32ng33sti31z21l22ob32ne41i31r21s21t21u21y12ia31n23cad32ie31y21d31a31e31i22ec31n24grap22lo21n31.31d31o21o31n22th41a31u11k11l22an32st22ia33cab32er31g31n42ar22oi22um41b11m11n12oc22d.22em31t21g22in42ca41t23le.32ye45phono41t22ni21p21r31y21s31s21t31a22un11p23ara21e31d31l31n31r31t25osite11r23aye23eci41o32em33fac32la33mac33neu31r32se43pli41s33ten31v22ie32nt31s41o23oca43ess44ity.33fit32ge31l32se31t11s21e32ud52od61f21h22ib11t22ab21e21h22im24omat23rol22ur21w12ub33esc21e21f22lc21m21n22rr21s21t31e41r31r33ted42in11w02qu25ainte32si51r51s31v22e.31r31t26intess33var03rab31i34olic52oi23che41u31l23dig42og23ffi31t21i22lo23men41t53riz31i32ou23neo32ge33has31i31o22or23per32hy22rc31e41f32il21s24tion22ut23vai32el23zie11b22ab31g21i31f31n41e42g.51e21o11c21e31n22ha32er22ib31t22um13dal21i31a32er31n41g12e.22al31n32rr31v31w24brat24cipr33oll43mpe32re34tang21d31e32is41t23fac31e42r.31i31y23gis22it22li31u23nta41e21o23pin33osi31u21r31i31o31u22s.32pi33sib31t42al41r23ter32iz32ri52bu21u32ti21v32al32el42r.51s51t32il33olu22wh11f21u21y11g22er31t22ic31n41g31s31t21l22on21u11h21.22al12ia31b31g32l.21b31a23cas31e31i41d41e31o23der23enc41t31r31t23gan31i23liz23man31i31o32pe22na41.31d31e31g21o22ph41e31l42ic21q21s31.31c31h31p23tab33ed.42r.51s32ic31u41r23vel41t31i32ol11j12k.22et22ho22le32in23rau22s.11l21e31d32qu22ig31s41h21o11m22ac21e31n32rs23ing51.31o31t21y13nar22el31r31t31y22ic31s31t31v21o31u21u13obl32ot21c31r21e33las34pide22fe32il21k32er23le.24mesh42te31i31p23nal31e32is32ta22om31t23pel32ic22ri31o24sper31s23the33ron31y22va32el21x11p24auli22ea32nt32r.31t21h23ing21o11r22ec31f31o32st22io31v22on31s22ys11s21a32ti21c21e31c41r32r.43adi31s31v21h31a21i31b22on21p21w14tach31g22eb32nd31o23hou21i31b31d32er31g32li41l41y32st31v23reu31i33oph22sh12ua22el31n22gl22in23mpl21n31k32ty22sc23tin12ve32il32li31n32r.32st31y22ic31v21o11w12yc23nge21t13zsc02sa21b22ck32ri31t21i23lar33esc51w31m31o31t22nc32de21p34aril22ta32io31u21u23vor21w11b14cant31p42er33tol31v22ed31i31s21h33itz31o36roding22ie32nd33utt22le31i22of32py33ura26raper.21u23yth11d12e.21a31s31w22co31t21d31e31l21g31r21i22le31f31v24maph31e42st34itic32ol23nat31c31d32ed31g32in32td41l22pa34temb22r.31l31o32vo21s31h31t22um21v32en22wi21x11f11g11h21.22er31v22in31o31p31v21o33est32ld31n31r41t21w12ib22cc23de.42d.41s51t51w31i41z23gna22le31y21n31a32e.31g21o31n41a21r31a34esid21s23tio21u21v21z11k21e31t23ine41g23ysc11l22at21e23ith26ovakia11m21a32ll31n22el31n23ith23old11n11o22ce22ft24gamy23lab31d32ic33ute31v21m22n.31a31g21p33hic51z41y22rc31d21v31i12pa32ce42in31i31n24ecio32nd31o31r22he41r51o31o24icil31l32ng31o22ly25okesw31n31r43tsc61w31t15quall33ito11r11s21a33chu31s21c22el32ng32s.31t23hat21i33an.31e41r34gnab32ly21l31i21n24pend21t23ura21w12t.22ag31l32mi41p32nd44tshi31p34rtli32t.41i21b22ed33rni41o31w41a22he21i31.31a31c41k31e31f32ng31r22le23ock32ma32ne31p33rab41e21r32ad43tag51u41y34ibut41d31y23scr24upid21w21y33lis11u22al21b21g22is31t21l21m31i21n24pere21r11v11w23imm21o11y21c21l22nc31o23rin23thi02ta21.21b33les35olism61z22ci22do21f24gon.23ilo21l31a32en31i31k41a33lis32og23min31o23nde32ta24path32er31l22ra31c31e32iz32rh22se31y23tic32ur22un21v21w23xis11b11c21h31c32et33ier21r11d12e.26acher.32di31t22ce31t21d31i21e21g32er31i22l.32eg42ro31i31s22ma41t23nan31c31d32es31t42ag21o21p31e22rc31d33gei31i42c.42es41s42za33nit31v22s.31s41.42es23the21u21x21y11f11g12h.24alam31n21e31a41s41t32is31t23ic.41a31l32nk21l23ode42ic42on34geni33ker31o33rit51z21s24ylan32sc12ia31b32n.32to21b22ck31o31u22di22en21f31y21g31u24llin21m31p32ul21n31a32e.31i32om21o31c33nee21q22sa31e31m31o31p34tica22tl21u21v31a21z31a32en11l21a31n22e.31d32s.32t.23ier21o11m21e11n11o21b24crat22do21f22gr22ic24logy22ma31b31y24nali41t31o31y22ra32ie41z21s23tic22ur31t23war11p12ra31b32ch41i51t42te34itor31s33ven52rs72ab51s25eache31f31m41i22ia42l.33ces42ia41s31m31v25ofic.51t34leum32mi32ni41y33phe42is44oles62is71t32sp31v22ui31s11s21c33hie21h21w11t22es21o25ribut21u11u21a31r22bi21d21e21f21i21m23nis22p.22re31i41s33nar31o31y21s11v11w21a21h22is21o11y21a21l23pal31e31h11z21e03uab21c25drati61u22na31i24rant31d31i31t21t21v12be31l31r41o21i32ng23le.12ca22ib31t22le21r21u21y12dd22er32st31v22ic32ed41s31s31t22on41y22si21u13eam22ne31s32te23ril12fa21l14ghen22in11i23liz21n31g22rm22ta21v33er.11j11k12la31b32ti22ch41e23der21e31n22gi21i31a32ng32sh23lar32ib41s21m21o21s32es22ti32ra31u21u31l21v13mab22bi32ly21i32ng23oro21p13nat21e31r21i31m31n32sh31v21s31w23tab33er.41s21u21y21z13ors21s21u12pe32rs22ia32ng21l21p33ort23tib31u12ra31.31g32l.31s22be21c21d23eat23fer31r24ial.31f42ic31n31o31t31z21l34ing.22no22os22pe31i23ser23tes32he31i41e21u11s22ad31n31p21c31i22ea32r.22ia31c23lin21p22sl24tere31r21u31r13tab31t22e.31l31n41i21i33liz32ne41g33ona31s31z21l22of31g35matic31n31u21s11u21m11v12xu12ze02va21.21b23cil31u21g31e33uer23lie31o31u22mo23niz22pi24ried21t32iv24udev12e.21d21g22l.32li31o31y23nom32ue22rd32e.42ig41l52y.41n51c41s32ie33min32se32th21s31.32te43ite22te41r31y14iali31n23de.41d41n41s31i21f22gn21k21l32it41z21n31a31c31d31g22ol31r31u21p22ro23sit31o31u22ti31r31y21v34ipar12o.21i33cep33rdu21k22la31e31t31v22mi23rab31i31y22ta32ee11v11y04wabl21c23ger31o22it22l.21m22rt22st43ewa22te23veg41r11b11c15earie32th22dn23ekn31t31v22ll21r22st21v12hi11i24desp21l33lin23nde31g21r22se22th21z11k13les22in12no11o23ken21m23ven11p12ra34paro21i32ta43er.12sh21l22pe21t11t11y02xa22ce22go21m21p21s11c11e24cuto21d22ri31o11h21i31l21u11i21a21c22di22me32iz11o21b11p23and24ecto31d11q23uis11t21i11u21a11x03yac21r21t11b11c21e31r21h31e41d22om31t11d12ee21r31f21s34tery21t12gi11h11i12la24labl21o21u14mbol21e33try22pa14nchr21d21g22ic21x11o21d21g21m23net31s21s13ped31r21i21o31c22ta21u13ram22ia21o21r12sc21e23ica31o31s21o21s21t31a32ro22ur14thin22ic11w02za21b21r11b11e21n21p21r31o21t11i23an.21l21s11l11m11o21m22ol23phr12te11z21w21y`, values: `0000400040000001000030000500000500000400005000004000300000005000050000400000040000030000100001000000050000050001000040000040004000050000004000004000500000300000500000002000040000004000000500000050000050000040000400000400000050000200005000030000050000040000050000004000000300003000003000005000000004000000005000400000540004000000500000050000300004000040002000500003000000030003000030000505000040000030000161000300040000002000005050000050000300005000000200041010002000034000500000400000050100050000400004000000500000500002000301000360000300000000500000300003000300003000000500000030000050004000000300030000500000010003000000200020000300005200005000040000300000230000610100040000040000050000000500020000500006000000004000050000100040000050000200003000040000055000050000050000050000020004010000030000040000005000000052100001000140000000050000030000300000500000005000063000040000010000001200002000050005000005000000300001000030000300040000003000030000500000500000500000040000050000200000010000001000000100000030000400000400000005000000501000002000140000500000002000500000004000005000040000050000050000400000300000050000050000050000400000000600000040000004000060400000040002000050000002000200000400006010000010000400005000002000400050010000040003000000005000002000200004000055000004000050000040000400000500006000000200000500000050000010000305000030000000050001000050050005000050000300003000030005000004000005000002300000210000050000440000500005000000200500000050005050000500005000000055000400000500000300020000040000050000050000500000010005000042000300000100030000050000005000030000400020004000005000200003000003000000400030000300005000004000030000500000400400003000005000040000040020000400600000400000040005000000404000000104040001002003000000300005000000500040003000300004003000020500030000050004400005000005000050001000100005000030004000400002000003000040000005050001000400000040005000400000400005000004000400005500005000030000400000500003000005000050000400000045000001030500050000030000500005000001000004000200050000000500005000200030003000000000600030000030000000400300004000000040003000001000040000500003000005000003000200000050000100041000300000033000400005000005000000300030000030000030003000004000500000000400052000500000005002000040000005000040000200000300004000040000003000000400001000400000301200001004000000200004000030000300050004000000400500040500000050000300004000004000000050000000300003000030000020000005005000000050000030000500030000005220003000050000005000000300050000000000400003000400050000000500000500000504000040000040040000003005000500000040000500003000003000050000004000040000100050000030000300000040000500000030000200002000055005000003000002000300020000000004004000020040000040000300000004050000030000300055040000300040040000050000400003000001000000500050000000200003000005000030000050000050005000003000003000003000000050050000000300000500400000050005000000030110004000005004000005000005500010000300000005000030000400002000005000004000040000100005000004000040000050000600000040002000050000500003000030000200004000003000040000300004200505000050003000500000050000100020000300050000004000030000050000050000010000400003000030000050001000300000030004000004004000040000500000400040004000005050000000200000050000040000010000500000040000300000050000400061000000040010000010000040210020003000000400000404104000000040000340200030000300003000030000500100000100003004050005000005004004003000050003000000500005000030000200000300050020043000200040005200300000500004002300100000300000020000000540004000500000300000050001000000100005000020303000013000000300300500050000100040220000210000050400000004500000000021030000400000022000040410430000503000000300040000300000400000400005003000500004100000050500005000000010550040500000005004000021100000034004000000000300004025200004200004004000300000400000400003000000400400000400030000050000062000006200000040000040005000040000000200030000005000000400001045050000004100000300001000000400051000500040042500003000000400000050040000000500004000040000050000030000040000004005000000500000050000050004000000011200400400000000500030000050004000000050000400003020004000040000030005000030000100030000200404000030000300000500040000300000000505000050000405400000420040004030050000000055000000200000340000000500300000005000003000003000000050040100500000000500000500000500003000000020300240000000300004001003000002500005000504000050000000003304000004003000020002000040003000000003000100005000050000000200000440000003004000004000004000002100000300500000100301444000005000000050000000040000040400000000400040501000050000022000004000004003000000505000000030000050000040040000003000050003000060130000300004004000000003000040000020000010000400050000500050001000005050000050000000003005000043000000040000200050040000000450000000030000000110000520000040000005000004000040432210000400050000500000200030000400000000300200306000040040000050400040000500050000000400030000000200030000040030000030000500000540102100000050001000000040340000400045000040000100000412050002340000044000200023000000022000300000500005400003000000010400000400005004000505000010050014005500250020000000500400000005000040000000040040000050001002500000050002100400000030030000050000004000055000500040050000300000000500000500000400000000050020001000004000003000000050003000010003000000400200030004000500000000500000500002020000010000030000250000300003000004000010002000002000010000300400041004000304000100200012500014300005000010000040000400030000300050300010000050000030000400003010000001001000030000050000005000100000050004000002001000020000020000000500001500000403002000101001005245003000021000030000300000400000210202300450020000104141003000005005000250004000040000004005000000500003000000040003000040040030004500000403050000300001010000005004000000040000505000000001500004000002100000401030005000035000040400005000000400021200400400040003000020010001100020000020010000005004000004000000050000400300000040000400010110400000400010010020500000400000500140030000001000500004000050000040000500000300000300050000043000000300004000050000040000040000050000200000300050003000000030020000500000030050000043000020000300000500005021004000004000004000040000300040000000500000501000050000030000002004000005000000005000000500000300000400500000400000400000200004000004000000400000200000300000050001000400000040000040001000400000300022004030041000004000010400003000003000030000030000100000504000040000000204000040000010000000500000200003000200003000400002000400004100240000400400050001004300010000400050000000004030000005500003000000005000400000400000000400500004000050000500500500400004000001000500050000140000400205000050000200500030000300001000050000000400003000300050000100400000500000040004000100040000400000004000500000400000000403000005000050000040000030000500004100010000020002003000004500000300003000000500000500004300003000020000050000002100030034000000400000004010000500000500003000002000040005000005000400004000050000050000050010002000040000030000004000500000010200500000330004000005000050000003005000000004000000500030004000005000000300300005000040000000040000300000100005000050000030000500000500000500000300003000005000050000500003000003000003000500050000400040000004004000003000040000050004000000003000050003000403005000020003000004040300000300010000300005000000404000040005000050002000300000500005000030000005000000000041633000104000010004000000500000400000030000300004000000400005050040000050000100000300430300010000404000000030040000002000004000030000400020000030000000500000300005000003000005000005000040000000300000040005000003000000040010001001004023400050000003000000040000300001000400000040000040040000003400400040000050000000300200000500050000004000100001000300000030040000003004000000405000000140040000004000000020020000050000300000500012002000005000005000040000004000000400000400003000000500010002000020000050000005000002500004400000400000400500000040002000003000020000050000100030006000300000500000040002000004040000004003000005000402000300002000005000000000050200000500000400004000004003000000003000161000001000500000000400040005000050000000500004000005000030000300000300000500000300000500000300005000050400502000105000300003000004000040000500050000025020000050000500000300000003005000000004000100050000010000300000400400000040050000500010004000050000300000050030000300010005000500000004100003000003000400400000004000050404000005005000000500003000030004000000000545040040000000400000300400001000400005000020000030000400000200000500001000001050000000441004000040000500000250004000020040010000302300043000003000040000000300000030003000000040500000500000400000030000500000000500050000050040000200050000000250020001030000400004000005000004200016000500000000400030000002000300000020540040010050000004000004000200050000005000000500004000005000054500004005000000050000200004000052302000400020030000500400000400000500003000000400040400001001000004500003000000300200000500005000000500003000000050040000000540000400003400000400003000420002000000040004000050000050004000010000040000002000005000400004000010000031000300040005000000005000200040000004000040412020003000000050004003000050000040000010050001040000500100500000040000000550000000040300003400000050054000500030000004003000004050003000002000400005050000100001000000040030004100003000500500000030010040000400400012000000010000000400100020000400001000005000400002100002000000100300000055000344000300000243300000005003002143100500000500000050050000000103010040000004000000025000000050000000000050005000000040000004000000040400000000000140000040000004002050000003004030000020005005030003000404001000003010025300050003040000040004000040050000000100030000003000400004000004005000000004000005000000500550000004000040000230500003000050003000005000000200000300004000000500000500000050000001000045000000300101000030000004000050000040000505003400004000000400050000004000200000400050000050000504000000030000400000050030000500000300001000025000400004000004000230100100050000400000050402000004040000000400040035001400040003000004000040000300000400000300000005000020400414000040200000300410000042100000300500000500000400000400050030040004000000300040005003000000004000500006100000500000003000500000400050000001010000000003000500450404000050005000000300412040004000001000210000050004000040004000000500000400003400400100400000030000300000010000020210020000040005000020040000000304004000500000040400000040000040000004003000005000005000030000500000500001000030005000100025000500040000500004000004000004000000005040000000440000400020000500000500002000003000040000250041005000004000004000000200430000300000400005000300020004000005000005000030000040020000500000040005000003000040000005000010000500030000400000300040002000050020400040505000000300054000400500003000001000030000100003004000000010000500000050000400400000030000300400020000050003000000030400003000003000030000300044000040000000100020000300005000500000050001000304540300400400010000340040000025000005000300000100000040050001000300002000030000400020000002000005004000003000040000500003004000003000000500000000504000000100050000005000500004000000400030000030030020000300020000430040000000004003000400000500000200003000000040005000000000124000040000005000400000050000040000400002000050000400000300001000500000050000000500000000300040004000200021000404000040040002000003000000050200002040000100500040002004000000040020001000040000300000400000030005000003004000050005000004000400020000040000004003000400004040030003000005000003000003030400010000040040000005000040004000040040400000500001000050000400000300552000040000004050000000006300005002000005000030000005201000300400000300300000500000300000050000300000400500000500004040000004400000200000500000100020000400401000400000000400400000400000100001000004004000000020000500400000004000400040050030000300020000030000500000040001000000200000052001004000042000003000550000003000050000200000005050020000400000400000255040000040000005004000003000050000030040000010200003000003000043000040000000500000500001000500000033000430045000404004000000045000005000004000003000400000012010000101000050400000040000000030040500003000030005000000400040100200100000400050010600000304001000004030000004000300040105000520004000000050400040000004000500000105000000004000400004050000040104000040000100500012000050000040300100000000050412040003000004004000500100003000400000004004350040000030000040000630000003030000000400000500000400000501000040000300004000500040000004000004000004402100000441200040300000300061030020002000040000040000004005000300040000020000060000004100040010030600000550000003602000500000040000005000040000300005000001010000100000030000400000050000403000034000040000002005000500003000050000003000000400000040000004000300040000200050041405000000304000000323000400002000000500004000040000050050000000400040000400000040000300003000000500300000003000400000400500000030000004000300044400004000003000400040400400014000000300000300000500005004400000400100020000000150500000005500000003000100400000303000000400100400002000500003000030000300003040030400010000200200405000002300000400000005005000050002000500000300004000000040503000021230000000400000006000000500001001100400400000200003000000500030000000300500000004003300000005500000000300300000004004000000500000050050000000500500000000500000000004000400000050200004000200000500300005000005000030000400050041021204000200040004000050000000501000300000004000004000300005200050000000004010000020000300050003000000400300003000001000040050000400100500005000005000050000001000300003000030400000004000300100005000050042101004000400030011000050000300200405000005000010020000020000500000004000005005000020000000500101040000003000005000000400000400020005000000005000003000003100400050001010001001005000000050000004000003000500000040000105000000003003000400000041000045050000430000004045040002000400005000000000200003300000300000000610550000200030003000500000400020000131000020000004000050000040040000000400000400000530000000400005000500002000300000004000003000010000500004000500000000500000030000040410200500000300004030305000040000430000005500030000000400000021000005050000040300000500000400000005000050000000630000004004000001201000012010000000402000004000000500004000500000400000200400410010030100005004100040040000040100400005001010500000000002100520000040000002000500400000015000500000030000050000040100005000000300004000000400000300000003000040100000004000016003000002040000000006500000200500000300000030000402050003000001030000020410000005000500000005003000000004020000040005000041000500000500000300000050000400000000500400020043041204000500002050040010000200000005450000000003000205030000002400000404001002120040004000000400050000005000000400400005000400000050000200000004000400000040003003040000400000003000040050000400000400005000200003000000050000200000300300000004041400005040000030000500000302010050000030000001000040000000500100010004000050000100005000000040010000005200010000300000300005000000400020020000300000200030000000300020500002000004000000500005000000400000500005000040010004000030000040000200100000050040000020000405000040100020000201000400002000040000300000004005000004003000063000004000030000004400005000050000030000005000010003000001000500004000000040050000100001000400002004140004000030004340000300454000004000030000400004000500004000020000500000050000004010000300001005000000004000405000000040002000400030000003000000300010402050000030000030001000030004100500000500004000044120004000300000400004000300050030100050004320300040000000400005000540500000000001600005100300000011000005500000400003000040000400000100000500001400050000400050055005001000000050000400004000000040000500050010003000000030300100000000301400040000400100100004212005000000040040005000002000430000001000040200003000400004000004000500000005000100004000003000200500000040000020030000043000000400000100000050000400003000010004000500000400030003030004000010005000304003000030001201400040004400030040000030550000000300040000050000500033005000000400100020000050000000210300003000100000403000003000000003040000400000400000300000500000000035000000000050003000050000005000000030000300000300000100020400003005000000500000400050000300000002004000300020000500000004002550005000004000001000500000500004000030001100000300040005200300000040000005010002000001200005002000300003000000040004005000030000000500050000050000000500003000050200030000001000050001000400000000400200001000300030000030030000300000400002003000030000005000030400003001105000003000050000500000030000500000500000050000000400050000010340000040005000020003000030000030005000002002000050000050005000000200004000200030000600300000500000400000500000300000300000300005000001000500005000000000400040000030000000502000100040003000001030000020000050003000005000004000010003000001000500000300000400000001000030000300000030213003000003000000400000050000040000040034000000500500000050020005000050004000030030000000502000005000100300000400000020000500000500000030000010000030000500004000001000010000501001000500004300005000000500000005005000000300000500005000000004004004500000300005000001000100000300003000002000002005000003000005003000000400000500000040030000040030400000100003000005000000004000500001000030000200040003000040000000500000440005000000300000300000040004002000040004300000040000200050000000500000500004000000004000300000500004000050001000500300040000003110000500000034003000005000030000030000300000050002003030000300000050005000040000050000020005000400000040000003000400006340000300000000405400003000003000050000010000500400000610000101000040000400000400400500000030000040000004040000060000004000030000040000300001000400000050000050000000060400041000000040000300000500300000005000440000040000200005000500000000500000400000004300041000440003040000040002022003000030000000004000400040000040000210004004000000400040000400000040000500040000000050004000004000000050000040000000050400000030000300005000001000200050000050004004004000000050000300004000040000010050000000230000005001300050005000000300000020300003000005000000004040000030500010000030000040021300040000040004000500000300500003000000300004000000300002004000000040400030100000403000005000002002321223000000005000030000210000050040000000400005000000040004000004041023000405000000500003055040000020000300500000100000000010003000100000005000400004014000040010000001004000040050000410000500020004000050000300003000030000005000000200004050000000050000030000005000004001000030000100000030030000000020003000000005000000305004000004300040000030030000000200000000330000000500000210000300000300001021202003000200000363200003632004004000210005400200020000030000300405000300040040000030050050000400040003000400020000405000002050000000300003000004000000400003000200000210006303000000600000060005020000300003000000005005000034002000003000100000030011000000040003000050000330000000160000500000400200004000200000003003045100000200000300000005000040000520000400000500001000003003000000005000004000500400000020000000040004000500000030000500001004000040000002000400200005000000500000300100004001002000000403000000400040400040000003040000020000400004000000400300020000010000300005000500000040005000000023100000500000050000004000000560002200001000030000005000040000020000500000030000400000300005000010000500040400000400001000500000400000010001040400000004005000400000400000005000002000500000030000040000040400030000041000000020050000002004000000300050500000500000050000005000000500000400010000404000020030003000030000004000300005000050000100000400300004400040000003000040004000300000400000300005000400040000500000004000040000005000030000030000010000500000500500000003005000000005030000000400020005000000004000040000400010500000000500020000050000400020004000000400300000040003030050000000050000005000000300002000005000005000003000003000011003060000300000100004000040000100006000001000040200005050004000040000050000304010000500200030000050000030000400000040000300004000400003000040000500003000050000100403000030000004040000300000300010010200003000040005200000500001001000050000002005000500000003000000050000004000040000400000400054000004001000050000003000000300000300050000050000004000400000100000040000400000500000501003005000400005000000500003000004400300003000140004000040040000004000004000040000040000400004402010000050000400200030000004000050000001001000300000520100050000100040400000301000500000004040000300000004000050010000010000500000400400000300000003000004004000004000004000010000030000000004004000030003400030000400003000003000020000050004000500000005000400100000000400300000500005000003000030000004003000100040500000003000100002210050000000300030005000000004000003000000500004000500000403000000040001005030050000500503000000300004005000500045000004500040000610000021000000504000400000400000020400000040000000010001340005000401002000000050400000004400000000005000000400001000004014504000004000004000500023030000440000440050000020000305000001005000050000000110040000003001000106500004000000500400000004005000000050050000400000400000000330003000041000040000004040000001400050000050505005000000300000405000430230020200000100500000010000300300000000500040000100005000000030000400000540000010050003000000002000500000000050000005005000000500040000000040400002100020005000000300010005000000005000200005000500000100030000050001000500000240000300000500000500000010001203000020000000530000100021003000000030000300004050005000000000540141000040000003320110000400000032003000002000050000300034000000040004004005000000050000005000000050000504000005002000320000120000050000000400003000000040250002000002000300000000001000005000210000004005000400000400000000050040000000400000030000000304000000000400300300010200010002130010000302500300005000004000005000003000010002340000400000040005000530005000040000400040000000040020000050005020000200002000000040120000500000021005000040400000300050000000010000500400000000500500000002000005003000002004000050000100050000004000030000030005000001000500000000030500000040001000100300000004004000000000110500000004000000000500040000400000050000001041403002000000100100001000043002300500000030400002000030002000200160020400002000006400004040003000100000005000500010003210030002000005000050011000050000000400000050040040030000000500002000500000500000304000000001500040000050000110000050000040000000306060000050000050000040400004000000300050020000040005004000000040000000400042000000400210400040000010000500000310001004104000000004000000040400000000450000210000500100000040050000050030000000020000016000004500000020200030030000030000300004000001000000040001000004000500000305003030010001000000020000005000000300000050050000000005040000400000300000300200000050300030004000210410200000041000000400204000000300000050000030030000005000005000400005000004000005000500000000030000015001000012004000000005000005000200000041000003001000004002340000040002020400000400004010500003000000020050020005000000005001000400000005002100020003000003000000231010000050000005005000003003000000040005000004050000000003000040100000040100000300003000200050000004300003000030000005000001020005004100004212100003000500004000020000020000500000020000200000400030000040000030004000040000002000030000005000002000300500004000000300041010000003000050000000400004000000400000030010000400050000001000000000003300000505000000100005000040000050500000040000000500050000004000002000000040000040000003000300101000005000000504000000005000000120030001500030001500001010030000030000030000500000441204000000300000404004320400005000000010100041000010003000040000024000400450303000004000230003000050000000300000030000050005003000400004410001000000440001004000200000250000003005004000040400000040030000000010000005000004000050000002000030000300100000400400400003000040000014004500003000003000004000400000030300030004000050003000050000000401000003000003000005000500004000050300004000400000100400000004000400000400300003000003000050020200050000400100000040000040003000400005040001000005005000000004500000003000004001000004000020050000030000050000040000040400040004030014040000005000010000000340000030000500005000500004000040000100043000000050002000004020000400010000400020000050000003000340040000030000400000040000004005000500400005000100010000005005000003000030000300000005000500000040100400000400002100004000004000004001000050000400000400000400003000000400000100030000100000300002000050000004000000400400004000005000050000030000000400400003002000500005000004000002003000005000200005000030000040000010005000050000001000200000040004003000400004000040000000040412000050000300000030000000050040005500004100050000050000500000050000400000040300040012000300401005000214000050000030000400400006000000500000050000100050000500000500000500030000100000000030400040000003030000003000040004000000300050000040005000000101000040000100000000300000005000040000000300000004030000000030004204000000040000010000004000003000040000500050000500000500000430000500000500000300005000004200050000003300001004040002000000504000000030030400010000400050000030000300003004000000030400003000001003305000000400000100100501300000400050005000030000000500005000000400400004004000004040400500020000050000005000005050000004000400004000000362001000000140050000100300005000000003000400000100000300050000400100000030300000400200005000002000050000040000040000430000000030005040004000030004001020041000001005000050000400003000000400000400006000030000400040005404000040100005004000000304000005032010004000002000004000500010000200005000403000500050005000400000500003004000300000400000005000300100000030120300010003000405003004050001001002000050003000004005003000004000040100500010004000000400050010004005004300100300000050003000500000005000400550000000300300000500050005005000014005004500004005000040000400040000000500300300040000020005000005000500030000400040032000300000300300000400000400100030001000000004030000003000100010520000240020000400040010000300000421003000004000400500400100004000500031000000441202300400`, letters: `.abcdefghijklmnopqrstuvwxyz`, exceptions: `as-so-ciate as-so-ciates dec-li-na-tion oblig-a-tory phil-an-thropic present presents project projects reci-procity re-cog-ni-zance ref-or-ma-tion ret-ri-bu-tion ta-ble`, plainWord: /^[A-Za-z][a-z]*$/ });
  var r3 = (t3 = {}) => l3(n3, { minWordLength: t3.minWordLength === void 0 ? 5 : t3.minWordLength, minLeft: t3.minLeft === void 0 ? 2 : t3.minLeft, minRight: t3.minRight === void 0 ? 3 : t3.minRight });
  var i3 = r3();

  // node_modules/fast-justify/dist/spanish.js
  var n4 = c3({ trie: `02.a24brea51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24croa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA25naero44lcoh44mnio35epigr33iso51\xF335teoje63nes42ia51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24ttoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11b26ianual42ur35enand62pa62ve53est53int54olie32ox32un32\xF3x11c23aut22oa43cer53ree43gen52ul44lesc52ic44p\xF3st45rrend43uto44xial31e43dic61t52uc44fici42t\xE143xis31h43ech54rent52si61o51t42ib31i44mput42to34nurb31o42ki43per51t52\xE9r44rden62in62\xEDn31u31\xE143gul31\xE931\xED31\xF342pt31\xFA11d23esa41e51m51n41h41i57nteresa;1e;1o;1\xE1;1\xE9;1\xF341o41u41\xE141\xE941\xED41\xF341\xFA32ut25iecio72ch13ena44ceit43jen52\xE9n43mor52\xF3r42rb31e44mist53\xEDst31h43est31i31o42ja61r51e51o51\xE151\xE951\xF331u44mera71e71\xE131\xE131\xE931\xED31\xF341j31\xFA22xa31e31h42al52us42ib43ort42um42\xE1l42\xEDb43\xF3rt42\xFAm31i31o31u31\xE131\xE931\xED31\xF331\xFA11f11g15hemee24umea51o13ina44barc53ord44cent62pt44dapt53opt44fect45guant44lien53\xE1mb45movib45naliz52ic61m45pagab52el53laz62ic54reci73hen72ns44rm\xF3n53rug44sist44tent31e43fic71i43leg53udi44narr54cont44quid62\xEDv43vit41x53act52ha31h31i43cua61o46gualab41n31o44bser44cenc71t52ua62la71e71t71\xE161o44fens44port34tera61e72sa81e81o81\xE181\xE981\xF361h61i61o61r72og73ump82pc91t61u61\xE161\xE961\xED61\xF361\xFA31u45tiliz31\xE143nim31\xE943dit31\xED31\xF331\xFA43til11j11k11l11m26alacon71s51e55ndant91z43edu52st43int24ilia51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA32oa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11n11p26anafri54meri53rab62\xE1b45europ43hel53isp45islam72\xE1m44\xE1rab44\xF3pti24osta62ci62je61r51e62ar63lec81r91a62ma81s71e71i61o62rg71i72\xEDo62ta51h51i63cer62go62la71e71l81o71o71\xE171\xE971\xF363mpr61n71d71e73udo62sm72ta62za71o51o62pe63res53rev62om51u62la71e71o71\xE171\xE971\xF362ra72eo51\xE151\xE951\xED61n51\xF361n71i51\xFA23rea41e41h41i41o53cup62\xFAp54rdin72\xEDn41u41\xE154mbul41\xE941\xED41\xF341\xFA32oa54bort41e54tarr41h53iba71e71i71\xE171\xED52\xEDb71a71o41i41o41u41\xE141\xE941\xED41\xF341\xFA11q11r22ea45biert51r53sor62\xF3r46condic52u\xF152\xFA\xF144dmis71t62\xEDt42eg44firm53\xEDrm44grav62up62\xE1v44just53\xFAst44legr52im62sm71t62za71\xE152oj51q53\xE9gr53\xEDza52\xF3j42ma51e51o51\xE151\xE951\xF343nim52\xEDm45parec54rend71t63\xE9nd63\xEDet41q43sum52\xFAm41z31e31i41m42na51c51f51g52ic51o51s51t51v44vind31o41b41c41j43rga54ient31u44bica71o71\xE171\xF361q53\xEDca61q42ma62ti53\xE1ti43nia61d61e61f61m61r61s61\xE961\xF351t51\xE151\xED61r43sar52\xE1r45tiliz72\xEDz31\xE142br42ma51e51o31\xE931\xED31\xF331\xFA11s28ebentrad23oas23uba54cepc71t63u\xE1t54flue54lcai65iment63ter52rr53sta71e71o71\xE155t\xF3mic41e55jecut55lemen54mple54nten54spec63tac72im73ruc72\xEDm41h41i52da61o71r62\xF3n52en61r61s52ll54mien53nsp66tenden51r52\xE9n41o56ccipit54fici54rdin72\xEDn43ray41u53rba41\xE154rtic53sta71\xE971\xF341\xE941\xED52mi52nd51r41\xF341\xFA34rest43oes11t26eleimp53obj63l\xF3t24rasa51e61g51h51i62eg51o61\xF151u62da71e71o71\xE171\xE971\xF363nta81e81o81\xE181\xE981\xF351\xE151\xE951\xED51\xF351\xFA33i\xF3x11v11w11x11y11z02a.12ae21\xF313ba.33is.32n.32s.15cante26iones.33\xF3n.23toa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA12d.22a.32s.24enoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24las.32e.42s.32o.42s.23me.24nos.22o.32r.42a.52s.43es.32s.23te.14eroa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA18ficionad23roa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA14groa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA15igan.12l.23es.17merican24ilia23os.12n.22do33roa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA23fia41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24gloa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA23tea41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA13os.15picoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA12r.22a.33is.32n.32s.24chia51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA22e.33is.34mos.32n.32s.22ia41.42s.31o41.42s.23la.42s.32e.42s.32o.42s.23me.24nos.23on.32s.23se.23te.22\xE1.32n.32s.22\xE9.33is.32s.23\xEDa.42is44mos.42n.42s.32s.12s.22e.33is.32n.32s.23te.43is.42s.14tes.15udioa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA25stroa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA23toa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA14\xEDso.42s.01b11.11b11c21n21t21z11d11f21t11g21n11h16iblioa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA22en41b41c41d53as.52o.41f41g41h41l41m41p41q41s41t41v41z22oa31e31h31i35log\xEDa31o31u31\xE131\xE931\xED31\xF331\xFA23un\xED11j11k11l21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11m21n11n11p21n21s21t11q11r21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11s11t21s21z15uscaa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11v11w11x11y11z01c11.13aca22ga42s.31o25rdioa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA11b11c21n21t21z11d16efaloa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA24ntia51e51h51i51o51u51\xE163rea51\xE951\xED51\xF351\xFA11f21t11g21n11h21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z14ianh42oa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24bera51e51h51i51o51r51u51\xE151\xE951\xED51\xF351\xFA24cloa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA23toa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11j11k11l21.21b21c21d25eptoa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11m21n11n21.23eor24icoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA14ompt25ntraa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA24rtaa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24smoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA25ulomb11p21n21s21t11q11r21.21b21c21d21f21g21h23ioa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA34ptoa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA21j21k21l21m21n24onoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA21p21q21r21s21t21v21w21x21y21z11s11t21.21s21z16uadrua61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA33sia51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA22lo11v11w11x11y11z21.17\xE9ntrico01d11.11b11c21n21t21z11d14ecaa41e41h41i55mient41o41u41\xE141\xE941\xED41\xF341\xFA24isti24ntoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA26rmatoa71e71h71i71o71u71\xE171\xE971\xED71\xF371\xFA42oa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA25sabor53rid46cralic91z43fia61\xE161\xE961\xF352\xEDa61e61o43gua62is44huci42la54inic81z72\xEDc81z61v44ngel61r47prensiv45rroll42sa51e52tr43tes43yun43zon52\xF3n32ea51b51d51m51n51r51s42ca61b61d61m61n61r61s52ha61e61o61\xE161\xE961\xF351o51\xE161b61d61m61n61r61s51\xF343dif52uc61q44meja71e71o71\xE171\xE971\xF353pe\xF162\xE9\xF153\xE9ja71e71o45nfren72\xE9n41o41q52ue61\xE943rci51t46scombr52pa64erac92nz62in62um55tabil72ci73lin62im63res72uc42\xE1b51d51m51n51r51s35ideol61r52ia61o43ert42gn53ual62\xE1l46lusion82\xF3n45magin61n53pon63res45ncent63lin63orp64rust53enc71t54fart62ec61l72am63orm53hib54sect63tal54tegr71r62ox62ub53ver44sten36obedec81z73ien53lig53str43cas52up52\xFAp43dor42la61c61d51e51l51o51\xE151\xE951\xF343nce44prim43rde52ej54gani54ient62ll53nam53tij43seg42va51i51\xE151\xE942xi42ye51\xE934ubic61q54stan43dan61r61s43ell43nan61s51e52id62en71r81a71s61m61r62\xE9n71r71s61\xF351o51\xE151\xED61a45rbani44stan42\xF1a51\xE135\xE1huci42la34\xE9cha61e42rt33\xF3la43rde11f21t11g21n11h15ielec42\xE9c11j11k11l11m21n11n11p21n21s21t11q11r21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11s11t21s21z11v11w11x11y11z02e.15acia.52s.42o.52s.24dla.26miento15canoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA22oa31e31h31i31o31u31\xE131\xE931\xED31\xF331\xFA23toa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA33roa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA28uatorial12d.24las.32e.42s.32o.42s.23me.24nos.23ro.42s.23te.15edla.15lectr24\xE9ctr15mboca22io23os.12n.23doa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA23eaa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24hebr25teroa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA32oa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA33rea51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA12oe22s.21\xE112r.24aba.53is.52n.52s.43le.66mente.62s.32d.42a.52s.42o.52r.62a.72s.63es.52s.34mos.32n.33ra.53is.52n.52s.42e.53is.54mos.52n.52s.43on.42\xE1.52n.52s.42\xE9.53is.52s.43\xEDa.62is64mos.62n.62s.52s.32s.42e.53is.52n.52s.43te.63is.62s.34tes.25emos.24ior.52a.62s.53es.55idad.93es.56mente.23la.42s.32e.42s.32o.42s.23me.24nos.23os.23se.23te.22\xE1.36bamos.33is.32n.36ramos.45emos.32s.45emos.22\xE9.33is.32s.23\xEDa.43is.44mos.42n.42s.32s.12s.26cleroa71e71h71i71o71u71\xE171\xE971\xED71\xF371\xFA26tereoa71e71h71i71o71u71\xE171\xE971\xED71\xF371\xFA14tnoa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA14ucoa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA23roa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA16xacerb33ger33lum33min23ecr34g\xE9ti34quia23ige41i41\xED32ja41o41\xE133lar42ia51e51o51\xE151\xE951\xF332ma41e41i41o41\xE141\xE941\xED41\xF333tos24obi\xF334crin33esq34gami43\xE1mi33ner34plan33tic51q52sm42\xE9r24poli24traa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24uber33dac51r51t24\xE1men32ri23\xE9ge23\xEDge32ja41o33lia51e51o32ma41e41i41o23\xF3ti14\xE1ndo01f11.18amiliari11b11c11d15emtoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24rroa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11f11g11h14iloa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24sioa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA23toa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11j11k11l21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11m11n14onoa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA23toa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11p11q11r21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11s11t21.11v11w11x11y11z01g11.14aloa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA26steroa71e71h71i71o71u71\xE171\xE971\xED71\xF371\xFA43roa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA11b11c11d13eoa31e31h31i31o31u31\xE131\xE931\xED31\xF331\xFA26rontoa71e71h71i71o71u71\xE171\xE971\xED71\xF371\xFA11f11g11h14igaa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA25necoa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA11j11k11l21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t24ucoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA21v21w21x21y21z11m11n21.15onal.53es.32o.42s.11p11q11r21.24afa.52s.42o.51a51e51h51i51o52s.51u51\xE151\xE951\xED51\xF351\xFA43\xEDa.62s.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11s11t16uardaa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA11v11w11x11y11z02h.17abiente35lante23loa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11b11c11d15ectoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA25licoa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA42oa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA25matoa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA32ia41e41h41i41o53la.72s.41u41\xE141\xE941\xED41\xF341\xFA32oa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA25patoa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA33taa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA25teroa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA23xaa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11f11g11h15idroa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24pera51e51h51i64c\xEDne51o64nimi73\xEDmi63xia51r51u51\xE151\xE951\xED51\xF364nimo51\xFA32oa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24stoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11j11k11l11m11n14oloa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24meoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA32oa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11p11q11r11s11t15uela.52s.42o.52s.24mana51o11v11w11x11y11z03ia.23na.42s.32o.42s.24res.22s.15beroa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA13ca.32s.22o.33noa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA32s.14dal.43es.23eo.42s.25itis.13er.13ga.34mos.32s.22o.24\xE1is.36monos.83la.:2s.92e.:2s.92o.:2s.53os.73la.92s.82e.92s.82o.92s.55sela.92s.82e.92s.82o.92s.63la.82s.72e.82s.72o.82s.63me.83la.:2s.92e.:2s.92o.:2s.63te.83la.:2s.92e.:2s.92o.:2s.32s.13na.32s.25dustr24fraa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA26genier23hal35erent42si51t32ib43est43\xE9st32um32\xE1l33\xE9st32\xEDb35\xF3spit32\xFAm23ici51a51e51\xE125munoa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA22o.32s.27teresar53im.62nd72st81u62or55regno52\xE9s33raa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA23\xEDci51a12o.22s.15slami52oa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA33\xE1mi23mo.42s.22oa31e31h31i31o31u31\xE131\xE931\xED31\xF331\xFA23ta.42s.15taloa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA01j11.11b11c11d11f11g11h11j11k11l11m11n11p11q11r11s11t11v11w11x11y11z01k11.11b11c11d11f11g11h14iloa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11j11k11l21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11m11n11p11q11r21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11s11t11v11w11x11y11z01l11.11b11c21n21t21z11d15eucoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11f21t11g21n11h15infoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA23poa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA23toa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24\xE1rea11j11k11l21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11m21n11n14og\xEDa11p21n21s21t11q11r11s11t21s21z11v11w11x11y11z01m11.15acroa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA21l31b31c31d31f31g31h31m31p31q31s31t31v24ntea23xia41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11b11c21n21t21z11d16eable.62s.23gaa41e41h41i43loa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA41o41u41\xE141\xE941\xED41\xF341\xFA25lanoa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA24nte.22o.23soa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA23taa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11f21t11g21n11h15icroa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24liar23nia53tur41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24riaa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11j11k11l11m21n11n21.14onoa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24rfoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA23toa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11p21n21s21t11q11r11s11t21s21z15ultia51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11v11w11x11y11z01n11.14amoa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA23noa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24rcoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11b11c21n21t21z11d15ecroa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24froa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA22oa31e31h31i31o31u31\xE131\xE931\xED31\xF331\xFA23toa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24umoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11f21t11g21n11h11j11k11l11m21n11n12o.24rtea51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11p21n21s21t11q11r11s11t24erin21s21z11v11w11x11y11z02o.12ae14ctaa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA32oa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA12eu21\xF314ica.42s.32o.42s.24dal.53es.32e.42a.52s.42s.15ligoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA25og\xEDa.62s.26\xF3gica.76mente.72s.62o.72s.14mnia41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA14ncoa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA23es.23toa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA13os.14ptoa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA16rnitoa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA23toa41e53p\xEDa41h41i41o41u41\xE141\xE941\xED41\xF341\xFA12s.22a.36mente.32s.22o.32s.24teoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA13xo.32s.01p11.15aleoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA25nteon23raa41e41h41i52s.62e\xF141o41u54lata41\xE141\xE941\xED52so41\xF341\xFA11b11c11d13edo24ntaa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA25rante34emia35pondr23taa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11f11g11h14icoa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24ezoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA23roa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11j11k11l21.24anct21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t24uria51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA21v21w21x21y21z11m11n21.14olia53ndr63tea53rca61q41e41h41i41o53mie41u51r41\xE152rq41\xE953ste41\xED41\xF341\xFA24rtaa51e62ro51h51i51o51u51\xE151\xE951\xED51\xF351\xFA26select43str34impr42nd34oper33ta.52s.41s11p11q11r21.21b21c21d21f21g21h21j21k21l21m21n24ompt33toa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA21p21q21r21s21t21v21w21x21y21z11s21.22ic42oa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA31q11t21.24eroa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA13uta31o11v11w11x11y11z01q11.11b11c11d11f11g11h11j11k11l11m11n11p11q11r11s11t15uetea51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA25imioa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA33roa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11v11w11x11y11z01r11.15adioa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24ncoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA22ra31e31o31\xE131\xE931\xED11b11c21n21t21z11d17einicia71e71\xE144\xEDcia23tea41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA33roa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11f21t11g21n11h11j11k11l11m24anoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA21n11n14omoa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11p21n21s21t11q11r21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11s11t21s21z11v11w11x11y11z01s11.12a.24lvaa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA23nct22s.11b11c21n21t21z11d16elenoa61e61h61i61o61u61\xE161\xE961\xED61\xF361\xFA23mia41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24rvoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24udoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11f21t11g21n11h11j11k11l11m21n11n15obrea62sa81s51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA24cioa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11p24anoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA21n21s21t11q11r11s11t23al.43es.22e.32s.25illa.62s.55ones.53\xF3n.23or.42a.52s.43es.21s21z1:udamerican24pera61r51e51h51i62or51o51r51u51\xE161r64vit.92s.51\xE951\xED51\xF351\xFA32ra51a51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA29ramerican11v11w11x11y11z01t11.15almoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11b11c21n21t21z11d15ecnoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA23lea41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA23raa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA33moa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA23ta.42s.33raa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11f21t11g21n11h14ioco32qu11j11k11l11m21n11n14opoa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11p21n21s21t11q11r21.24ansa63cci73tiv65minas62nd62tl51e62xu62\xFAn51h51i66berian64cion82\xF3n63da.82s.72o.82s.62ge71i71\xED62ja71o71\xE164lvan63sto62ta71e72iv71o82ri71\xE171\xE971\xF351o62ce64raci51u63bst61r62st51\xE151\xE951\xED51\xF351\xFA36sabuel54lcob61p63tar54ndin63tea55tl\xE1nt44era.72s.62o.72s.45oce\xE1n21b21c21d21f21g21h21j21k21l21m21n24opoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA21p21q21r21s21t21v21w21x21y21z11s21.11t21s21z15urboa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11v11w11x11y11z21.23sch15\xE9cnic06ultraa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA18niversid81t14teri01v11.11b11c11d11f11g11h14icea41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA24deoa51e51h51i51o51u51\xE151\xE951\xED51\xF351\xFA11j11k11l21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11m11n11p11q11r21.21b21c21d21f21g21h21j21k21l21m21n21p21q21r21s21t21v21w21x21y21z11s11t11v11w11x11y11z01w11.13ash11b11c11d11f11g11h11j11k11l11m11n11p11q11r11s11t11v11w11x11y11z01x11.11b11c21n21t21z11d14enoa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA23roa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11f21t11g21n11h14iloa41e41h41i41o41u41\xE141\xE941\xED41\xF341\xFA11j11k11l11m21n11n11p21n21s21t11q11r11s11t21s21z11v11w11x11y11z01y11.11b11c21n21t21z11d11f21t11g21n11h11j11k11l11m21n11n11p21n21s21t11q11r11s11t21s21z11v11w11x11y11z01z11.11b11c11d11f11g11h11j11k11l11m11n13ooa31e31h31i31o31u31\xE131\xE931\xED31\xF331\xFA11p11q11r11s11t11v11w11x11y11z07\xE1bamos.16dmela.62s.52e.62s.52o.62s.26nosla.72s.62e.72s.62o.72s.25sela.62s.52e.62s.52o.62s.25tela.62s.52e.62s.52o.62s.13is.16ndola.62s.52e.62s.52o.62s.43me.63la.82s.72e.82s.72o.82s.44nos.43os.43se.63la.82s.72e.82s.72o.82s.63me.64nos.43te.63la.82s.72e.82s.72o.82s.63me.64nos.15osla.52s.42e.52s.42o.52s.16ramos.25emos.25mela.62s.52e.62s.52o.62s.26nosla.72s.62e.72s.62o.72s.25osla.62s.52e.62s.52o.62s.25sela.62s.52e.62s.52o.62s.25tela.62s.52e.62s.52o.62s.12s.25emos.02\xE9.16dmela.62s.52e.62s.52o.62s.26nosla.72s.62e.72s.62o.72s.25rica.62s.52o.62s.25sela.62s.52e.62s.52o.62s.25tela.62s.52e.62s.52o.62s.13is.15osla.52s.42e.52s.42o.52s.16rmela.62s.52e.62s.52o.62s.26nosla.72s.62e.72s.62o.72s.25osla.62s.52e.62s.52o.62s.25sela.62s.52e.62s.52o.62s.25tela.62s.52e.62s.52o.62s.11s02\xED.12a.23is.24mos.22n.22s.14ble.42s.13da.32s.22o.32s.14mos.14smo.42s.23ta.42s.32e.43is.42s.34ica.62s.52o.62s.14tes.01\xF111.02\xF3.15loga.52s.42o.52s.12n.15steo.52s.13tic`, values: `00400000120000012000001000000120000012000001200000120000012000001200000120000012000001200000120000010000001200000120000012000001200000120000012000001200000120003000000032000000030000000032000000034000003400000002300000000300000000120000012000001000000120000012000001200000120000012000001200000120000012000001200000120000010000001200000120000012000001200000120000012000001200000120020001000000001000000043000000043400000043400000043000000043000000043400000010000010000012000200005000022000300000003000000003000000003000000030000000030000003000000003000000000300000000300000002200030000000300000003000000030000000003000003000000010000400000004000000000400000004000000040000006000000220003000000000300000200000003400045000004300000040000004300000040000000040000000040000000022000220000300000022000220002200040000002200200023200020200003000000300000210000202000340300230000034030023000003403002300000340300230000034030023000003403002300000202000202000232000202000202000202000202000050000000020000000300002220003000000000300000003000000030000003000000030000022200003000000003000000210000200000022200222000030000003000000030000003000000300000030000003000022200003000000003000000003000000222002220022200222000030002220022200222002100002000000200000002000000200000002000000200000020000002000000020000022200222002220022200222002220022200222002002000400000040000004000002220003000000003000000003000000003000000003000000003000000003000000003000000000300000000300000000030000000030000000000300000030000000300000000030000000300000000300000000300000000030000000000300000000030000000030000000030000000030000000222000300000003000000003000000030000000003000000030000000003000000000300000003000000030000030000000030000002100022200003000000030000003000000000030000222000300000000030000000030000000030000000300000000300000003000000000300000000300000003000000030000000000212000002120003002300000300230000030023000003002300000300230000030023000000021000000212000002120000023000030340000003034000000030340000000303400000000021200000212000002120000021200000212000002120022200003000000022200003000002220000300000222002220022200003000002002002002000010000000010000000001000001000000000010000000004340000001000000010000000012000001200000100000012000001200000120000012000001200000120000012000001200001200001200001000001200001200001200001200001200001200001200001200200200041400000041400000004140000004140000004100000000410000004500000004100000000410000000041400000041000000002220000300000000303000000300000002220000300000000230000000030300000003030000000030300000030300000003030000003030000003000000030000000030300000030300000003030000002100000222000030300000003030000003030000003030000003030000003030000000303000000303000000303000000303000000230000000030000000430000000303000000003000000003000000003000000000303000000303000000222000023000000000300000002300000002300000002220000303000000303000000303000000303000000303000000303000000303000000303000000022200002220000222000030000000222000030000000303000000222000012000012000010000012000012000043000000043000000040000000004000000000120000120000400000000012000012000012000012000022000030000000002200003000000000100000400000000400000000400000000400000000400000000400000004000000004000000002200002200002200002200002200002200002200002200200200022000300000000030000003000000003000000003000000000030000000300000003000000003000000003000000003200000300000000300000000300000000320000000300000000300000000030000000300000000300000000300000000300000000300000000300000003000000030000003000000000300000003000000030000003000000300000030000003000000300000030000000300000003000000000300000000030000000030000000000000000000320000300000003000000032000034000220003200000300000300000030000003000000300000000300000300000030000003000000030000000220003200003000004300003000000030000000002200030000000030000000030000000030000000030000000300000000300000000300000030000000030000000030000000300000003000000300000000000000003000000030000000300000003000000300000003000000300000030000003000000030000000300000000030000000002200030000003000000300000030000002200022000220002200200003000000000340000222000030000000003000000003000000000300000000030000000003000000000030000000000300000030000000030000000030000000030000000003000000000222000030000000000300000000003000000000300000000030000000003000000000300000000030000000000300000000210000222000303000003030000030300000030300000034000000300000003000000000300000303000000003000000003000000000003000000300000002220000300000000000300000000300000000030000000004300000022200003000000022200003000000003000000003000000003000000002220002220000300000003000000300000022200022200021000000210000020000010000000010000000043000000020200002020000303000002100000202000030000000020200003030000020200003030000003030000003030000003030000003030000003030000003000000000300000000030000000003000000000300000000030000000002020000202000020200002020000202000012000200200200200240001020102430004300000430000430000000000243000000043000000000120000120000100000120000120000120000120000120000120000120000124000430004300000000012000001200000100000012000001200000120000012000001200000120000012000001240000004000004000000400000400000040000040000004300043000043000004300000043000000430000400000000012000012000010000012000012000012000012000012000012000012000012340000000000001200001200001000001200001200001200001200001200001200001200001200001200001200001000001200001200001200001200001200001200001200001244300002000200000340000000000006043000040004000000000120000012000001000000120000012000001200000120000012000001200000120000012000012000012000010000012000012000012000012000012000012000012000012000001200000120000010000001200000120000012000001200000120000012000001200000120000120000120000100000120000120000120000120000120000120000120000124000000000120000012000001000000120000012000001200000120000012000001200000120000012400043000430000043000043000000000120000012000001000000120000012000001200000120000012000001200000120000012430004300000430000004300004300000300043000043000000300043000043000004430004430000443000443000044300044300004400004430000430000430000443000443000430004300004300004300043000004300004300004300000430000000430000043000004300004000430004300000430000430000400000400000004000000400000000001200000120000010000001200000120000012000001200000120000012000001200000120000001200000012000000100000001200000012000000120000001200000012000000120000001200000012000012000012000010000012000012000012000012000012000012000012000012005000005000010400200200232023202320200200232020023202000000001200000012000000100000001200000012000000120000001200000012000000120000001200000012000020000300000300000300400300000400300000003000003000003000003000003000003000003000003000003000003000003000012000120001000012500000000000120001200012000120001200012000120012002002000204000202020202020202020202020202020202020202020202020202020202020202020202020202020202020200232020020023202320232020002040002020202020202020202020202020202020202020202020202020202020202020202020202020202020202002002320232000000120000012000001000000120000012000001200000120000012000001200000120000012200200200200200104004000440004400000040004000000120000001200000010000000120000001200000012000000120000001200000012000000120000001220020023202320232020000000012000000120000001000000012000000120000001200000012000000120000001200000012000000120000012000001200000100000012000001200000120000012000005000000000120000012000001200000122002320200232004040002000200020002000200020002000200000202000200020002000002020002000200020002000200020000000100000012000001200000100000012000001200000120000012000001200000120000012000001200002120000212000021000002120000212000023000002120000212000021200002120000212000021200000120000012000001000000120000012000001200000120000012000001200000120000012000012000012000010000012000012000012000012000012000012000012000012200200020400020202020202000000012000000120000001000000012000000120000001200000012000000120000001200000012000000122020202020202020202020202020202020202020202020202020202020202020202020202002320200400032000000000120000012000001000000120000012000001200000120000012000001200000120000012000430000000120000001200000010000000120000001200000012000000120000001200000012000000120000001200000120000012000001000000120000012000001200000120000012000001200000120000012000001200000120000010000001200000120000012000001200000120000012000001200000120003000020023202320232020002040002020202020202020202020200000120000120000100000120000120000120000120000120000120000120000120000001200000012000000100000001200000012000000120000001200000012000000120000001200000012202020202020202020200000012000001200000100000012000001200000120000012000001200000120000012000001220202020202020202020202020202020202020202002004000232023200000001200000012000000100000001200000012000000120000001200000012000000120000001200000012000001200000120000010000001200000120000012000001200000120000012000001200000124000420020020020020040005000000001040020020023202320232020000001200001200001000001200002300000000012000012000012000012000012000012000012003000000000120000012000001000000120000012000001200000120000012000001200000120000012000000012000000012000000010000000012000000012000000012000000012000000012000000012000000012000000012000001200000120000010000001200000120000012000001200000120000012000001200000120034300000343000000343000000003430000000034300000343000003430000034300000343000003430000034300000054000003430000003400000000400000343000000034300000003430000000343000000034300000340000000340000003430000000003430000000004000000400003400000005400000343000003430000034300000300000300000030000003000000300000030000003000000303000030300000303000003030000030300000303000003030000030300000303000003030000030300000303000003030000030300003030000303000003030000030300000303000003030000030300000303000023000000230000002300000034300000034300000034300000034300000034300000034300000034000000034000000034300000034300000034300000034000000003400000000300000230000343000003430000034000000340000023000000000230000003000000000023000000000023000000023000000023000000000230000000023000000000230000000230000000023000000003000000300000030000003000000300000030000002300000003000000030000000300000003000000030000002300000002300000002300000000023000000000230000000023000000230000000230000000023000000002300000000230000000023000000000303000000303000000230000000030000000023000000230000000023000000002300000002300000000230000000034000000003400000002300000002300000002300000003000000002300000000230000000023000000000230000000230000000303000002300000023000000230000003030000300000003000000030300003000000303000030300003030000303000030000000230000000230000002300000023000000002300000000230000000230000000300000000340000002300000230000023000002300000230000023000002300000230400002304000034000000003030000030300000303000003000000023000000230000002300000230000002300000002300000002300000000230000000230000002300000023000000023000000023000000023000000230000023000002300000230000002300000000340000000230000023000003400000000400000303000003030000034000003030000230000200232020023202000045000004500020020020020023202002002320232023202000204000202020202020202020202020202020202020202020202020202020202020202020202020202020202020200200232023202002002002002004000030000003000000030000003000004000000043000000000001200000120000010000001200000120000012000001200000120000012000001200000120001200012000100001200012000120001200012000120001200012000012000012000010000012000012000012000012000012000012000012000012000001200000120000010000001200000120000012000001200000120000012000001200000125400000000040004000000400000400000040000040000004000004000000430000430000040000040000003400000340000040000000002243000040000000120000120000100000120000120000120000120000120000120000120000120000120000120000100000120000120000120000120000120000120000120000120010000000000120000001200000010000000120000001200000012000000120000001200000012000000120000001200001200001200001000001200001200001200001200001200001200001200001200000120000012000001000000120000012000001200000120000012000001200000120000012001240000001240000543000054300000054300000543000043430000434300000000043430000005400005430000543000005430000543000005430000005430000000543000000054300000543000005400005430000543000000543000005430000054300005430000005430000000543000005430000054300000543000054300000543000005430000543000000543000005430000054300000054300000000543000000543000000543000005400005430000543000000543000005430000054000000540000000054000000054000004303000043000004300000043000000043000000043000000000430000000000043000000000040000040000004000004000000400000400000040000040000004300004000004000004300005430000000540000430000054300000005430000004300000543000000430004300000430000430000430000004300000004300000430000043000040000000000120000000120000000100000000120000000120000000120000000120000000120000000120000000120000000120000000120000000120000000100000000120000000120000000120000000120000000120000000120000000120000000120000120000120000100000120000120000120000120000120000120000120000120000120000120000100000120000120000120000120000120000120000120000120000120000120000100000120000120000120000120000120000120000120000120003000000030000030000000300000030000030000000300000003000003000003000003000003000003000003000000300000030000003000000300000030000003000000300000300000300000300000300000300000300000300000300000030000003000000030000003000000030000000300000030000000300000030000003000000030000000004000001200000120000010000001200000120000012000001200000120000012000001200000120003000000300000030000003000000300000030000030000030000030000030000030000003000000300000030000030000030000030000030004000010400000000030020020020000000120000012000001000000120000012000001200000120000012000001200000120000012000001200000120000010000001200000120000012000001200000120000012000001200000122002002000000120000120000100000120000120000120000120000120000120000120000120000012000001200000100000012000001200000120000012000001200000120000012000001200001200001200001000001200001200001200001200001200001200001200001220020002040002020202020202020202020202020202020202020202020202020202020202020202020202020202020202002000000120000120000100000120000120000120000120000120000120000120000120000120000120000100000120000120000120000120000120000120000120000122002000204000202020202020202020202020202020202020202020202020202020202020202020202020202020202020200200400020020020020020010400000012000012000010000012000012000012000012000012000012000012000012000000012000000012000000010000000012000000012000000012000000012000000012000000012000000012000000012000000120000001200000010000000120000001200000012000000120000001200000012000000120000001220020020000012000120001000012000120001200012000120001200012000120000000120000000120000000100000000120000000120000000120000000120000000120000000120000000120000000122002002000000120000120000100000120000120000120000120000120000120000120000120000001200000012000000100000001200000012000000120000001200000012000000120000001200000012200200020400020202020202020202020202020202020202020202020202020202020202020200000012000001200000100000012000001200000120000012000001200000120000012000001220202020202020202020200200400030000003000000003000003000000200200020400030000003000000030000000000012000001200000100000012000001230000000000001200000120000012000001200000120000012300000003000000002020202020202020202020202020202020202020202020202020202020202020202020202020202020202002000000001200000012000000100000001200000012000000120000001200000012000000120000001200000012200200200200200400300000000300000000000012000012000010000012000012000012000012000012000012000012000012200200200000001200000120000010000001200000120000012000001200000120000012000001200000120000001200000012000000100000001200000012000000120000001200000012000000120000001200000012000001200000120000010000001200000120000012000001200000120000012000001200000120000001200000012000000100000001200000012000000120000001200000012000000120000001200000012000012000012000010000012000012000003000000003000000001200001200001200001200001200001200001200001200001000001200001200001200001200001200001200001200001200000012000000120000001000000012000000120000001200000012000000120000001200000012000000120000012000001200000100000012000001200000120000012000001200000120000012000001200000012000000120000001000000012000000120000001200000012000000120000001200000012000000120000120000120000100000120000120000120000120000120000120000120000122002002000000012000001200000100000012000001200000120000012000001200000120000012000001200002120000212000021000002120000343000000002120000343000000003430000000034300000002300000212000021200002120000212000021200003430000000021200001200001200001000001200001200001200001200001200001200001200001200000120000012000001000000120000012000001200000120000012000001200000120000012200200200200200000012000012000010000012000012000012000012000012000012000012000012000001200000120000010000001200000120000012000001200000120000012000001200000120000120000120000100000120000120000120000120000120000120000120000122002002002002002000000200000002000000200000005000000500000020020020020020002004400004400000440000440000000500000200000000120000012000001000000120000012000001200000120000012000001200000120000012230002300002300000000120000012000001000000120000012000001200000120000012000001200000120000012230000420000420000004300004300000430000004400043000430000004300004300043000004303000000430300000000430300000000043030000000043030000000004303000000004303000000000430300000430300000004303000000004303000000043030000000043030000000430300000000430300000004303000000004303000000043030000000043030000000430300000000430300000043030000000430300000043030000000430300000043030000000430300000043030030000043030030000004303000000004303000000000430300000000430300000000043030000004303003000004303003000000430300000000430300000000043030000000043030000000004300004000040000054000000000001200000120000010000001200000120000012000001200000120000012000001200000125000000000040000040000000040000004000000400000400000004000000040000040000040000004000004000000004000000300000300000030000003000000000120000001200000010000000120000001200000012000000120000001200000012000000120000001240000400000000034000000303400000006540000006540000000654000000034004000054000000000040000000120000012000001000000120000012000001200000120000012000001200000120000012000300000300002000200050000000000001200000012000000100000001200000012000000120000001200000012000000120000001200000012500000040000040000000001200012000100001200012000120001200012000120001200012400000400000000000120000012000001000000120000012000001200000120000012000001200000120000012104002002002002002002002002002002002002002002002002002002002002002001040020020020020020020000001200001200001000001200001200001200001200001200001200001200001220020002040002020202020202020202020202020202020202020202020202020202020202020202020202020202020202002002002000204000202020202020202020202020202020202020202020202020202020202020202020202020202020202020200200200200200200200104002002002320232023202000000012000001200000100000012000001200000120000012000001200000120000012000001220023202002320200000001200000120000010000001200000120000012000001200000120000012000001200000120000120000120000100000120000120000120000120000120000120000120000120000120000120000100000120000120000120000120000120000120000120000120054000200200040400020002000200020002000200020002000200020002000200020002000200020002000200020002000200020023202003000002002320232023202002002002002320232020020020020020010400000001200000120000010000001200000120000012000001200000120000012000001200000120002000300003000030000300003000430000300003000030000300003000030000004000001200001200001000001200001200001200001200001200001200001200001220020023202320232020040000000400000000000012000012000010000012000000120000001200000010000000120000001200000012000000120000001200000012000000120000001200001200001200001200001200001200001200001200000012000000120000001000000012000000120000001200000012000000120000001200000012000000125000000400000000120000120000100000120000120000120000120000120000120000120000120000120000120000100000120000120000120000120000120000120000120000122002320200232020000000120000012000001000000120000012000001200000120000012000001200000120000012000040000001200004500000001200001000001200001200001200001200001200001200001200001200000120000012000001000000120000012000001200000120000012000001200000120000012200200200200232020040000000120000120000100000120000120000120000120000120000120000120000120000012000001200000100000012000001200000120000012000001200000120000012000001200001200001200001000001200001200001200001200001200001200001200001220023202320232020020020020023202320000001200000120000010000001200000120000012000001200000120000012000001200000122002002002002001040000001200001200001000001200001200001200001200001200001200001200001200001200001200001000001200001200001200001200001200001200001200001200000120000012000001000000120000012000001200000120000012000001200000120000012200200232023202320200000001200000120000010000001200000120000012000001200000120000012000001200000120000012000001200000100000012000001200000120000012000001200000120000012000001200012000120001000012000120001200012000120001200012000120000120000120000100000120000120000120000120000120000120000120000120000012000001200000100000012000001200000120000012000001200000120000012000001220023202002320200200200200200232020020000000012000001200000100000012000001200000120000012000001200000120000012000001220023202320232020020020020045052302320232020020020020020040001020000120000120000100000120000120000120000120000120000120000120000120000120000120000100000120000120000120000120000120000120000120000120102010242000042000004200004200000043000004300000042300004300000430000042300000000012000001200000100000012000001200000120000012000001200000120000012000001243000000430000000430000000430000000000004300000000430000000430000000000001200001200001000001200001200001200001200001200001200001200001200001200001200001000001200001200001200001200001200001200001200001240000000001200001200001000001200001200001200001200001200001200001200001202000000012000012000010000012000012000012000012000012000012000012000012000000120000001200000010000000120000001200000012000000120000001200000012000000120000001200001200001200004300000001000001200001200001200001200001200001200001200001220002300023000000002300002300023000000000120000012000001000000120000012000001200000120000012000001200000120000012430004300001040000000120000012000001000000120000012000001200000120000012000001200000120000012000004300000120000120000100000120000200000004300000001200001200004000000000120000120000120000400000001200001220020020040004000001200000120000010000001200000120000012000001200000120000012000001200000120054000000343000000000560000012000012000010000012000012000012000012000012000012000012000012200200200000012000012000010000012000012000012000012000012000012000012000012000001200000120000010000001200000120000012000001200000120000012000001200000120000120000120000100000120000120000120000120000120000120000120000122002000204000000045020202020202020202020202020202020202020202020202020202020202020200000012000001200000100000012000001200000120000012000001200000120000012000001220202020202020202020200200400000001200004000000004000000000400000000400000001200001000001200001200004500000001200004300000120000400000001200004000000001200001200001200000120000012000004300000001000000120000012000001200000120000012000001200000120000012004340000004300000043000000430000043200000030000003000000045020020002040002020202020202020202020202020202020202020202000004300000012000001200000100000012000001200000120000012000001200000120000012000001220202020202020202020202020202020202020202004000320000000012000001200000100000012000001200000120000012000001200000120000012000001232000200400000000120000012000001000000120000012000001200000120000012000001200000120000012400044000420020020020020010400200200200200200200200200200200200200200200200200000001200000120000010000001200000120000012000001200000120000012000001200000120000001200000012000000100000001200000012000000120000001200000012000000120000001200000012000001200000120000010000001200000120000012000001200000120000012000001200000122002002002002001040000000120000012000001000000120000012000001200000120000012000001200000120000012000001200000120000010000001200000120000012000001200000120000012000001200000120050000500005000050000500005002002002320232023202000030030000030030000030030000030030000000120000120000100000120000120000120000120000120000120000120000120000012000001200000100000012000001200000120000012000001200000120000012000001220023202002320200200200200200000001200000120000010000001200000120000012000001200000120000012000001200000122320200000012000012000010000012000012000012000012000012000012000012000012200232023202320200020400020202020202020202020202020202020202020202020202020202020202020202020202020202020202020020023202320200200200200200104003000000001200000120000010000001200000120000012000001200000120000012000001200000120004503000020020023202320232020000000012000000120000001000000012000000120000001200000012000000120000001200000012000000120000120000120000100000120000120000120000120000120000120000120000120000012000001200000100000012000001200000120000012000001200000120000012000001220000122000012200001020000122000012200001220000122000012200001220000122000012200232020023202002002002002002320200000001200000340000000340000000012000001000000120000012000001200000120000012000001200000120000012000001200000120000010000001200000120000012000001200000120000012000001200000122000000012000001200000100000012000001200000120000012000001200000120000012000001223202320232020020020020003000003030000030000300000303000003030000003030000000030300000030000030000003000000030000002320232000234000000000002120000344000002120000210000021200000400000002120000230000021200002120000344000003430000000034300000000021200002120000212000021200060000000120000012000001000000120000012000001200000120000012000001200000120000012002340000000200200200200200104000000012000001200000100000012000001200000120000012000001200000120000012000001220020023202320232020000000120000012000001000000120000012000001200000120000012000001200000120000012000012000012000010000012000012000012000012000012000012000012000012000012000012000010000012000012000012000012000012000012000012000012000001200000120000010000001200000120000012000001200000120000012000001200000124000004000000000001200000120000010000001200000120000012000001200000120000012000001200000122002320200232020000230000230020020022020023202000000120000120000100000120000120000120000120000120000120000120000122002320232023202000204000000020200003000000000300000000000300000000002100000002100000002020000303000000300000000210000020200003030000000000303000000003030000000030000000003000000000030000000003000000000030300000030300000030300000030300000030300000030300000030000000000300000000030300000030300000030300000003030000003030000000030300000030300000030300000020200002100000000300000000020200003000000000210000003000000002020000202000020200002020000202000010000000001000000000100000001000000000100000000030000000001000000000303000000303000000030300000030300000000100000202020202020202020202020202020202020202020200000012000001200000100000012000001200000120000012000001200000120000012000001220202020202020202020202020202020202020202204000200232023200000012000001200000100000012000001200000120000012000001200000120000012000001220020022020022040000034005000000000001200000120000010000001200000120000012000001200000120000012000001200000127400000000540000000004000010400200200200200200200000012000012000010000012000012000012000012000012000012000012000012000001200000120000010000001200000120000012000001200000120000012000001200000122002000204000202020202020202020202020202020202020202020202020202020202020202020202020202020202020200200200200020400020202020202020202020202020202020202020202020202020202020202020202020202020202020202020020020020020020020010400003402002002002002002002002002002002002002002002002002002002002002001040020020023202320232020000001200001200001000001200001200001200001200001200001200001200001200001200001200001000001200001200001200001200001200001200001200001220023202002320200000012000012000010000012000012000012000012000012000012000012000012200200200200232020020023202320232020020020020023202320200200200200200104002002002320232023202002002320200232020020020020020023202002002320232023202002002002002320232020020020020020010400200200200200200200200200200200200000120001200010000120001200012000120001200012000120001220020020020020020020020020020043000000403000004030000004000000040000000040000000400000000400000000400000000040000000040000000004000000004000000000400000004000000004000000040000000040000000400000000403000004030000004000000040000000040000000400000000400004000000040000000040000000400000000400000004000000004000000040000000004000000000040000000004000000000040000000004000000000040000000040000000400000004000000000400000000004000000000400000000004000000000400000000004000000000400000000004000000040000000004000000000040000000004000000000040000000004000000000040000000004000000000040000004000000040000004000000040000004000000043000000430000004430000044300000044000000443000000440000004430000004430000004430000000443000000443000000044300000044300000004000000040000000040000000400000000400000004000000004430000044300000044300000443000000443000004430000004430000044300000044300000443000000443000004430000004000430000004004030000040300000040000000400000000400000004000000004000000004000000000400000000400000000040000000040000000004300000043000000043000000430000000400000004000000004000000040000000040000000400000000403000004030000004000000040000000040000000400000000400004000000400000004000000400000004000000400000004030000040300000040000000400000000400000004000000004000000004000000000400000000400000000040000000040000000004300000043000000043000000430000000430000004300000004000000040000000040000000400000000400000004000000004030000040300000040000000400000000400000004000000004004004000400000403000040000400004300004300000430004300004300043000043000040000040000004000004000000443000403000004430000400000004000000004000000040000000043000010400400430000043000000430000043000000400040000004000000020000`, letters: `.abcdefghijklmnopqrstuvwxyz\xE1\xE9\xED\xF1\xF3\xFA`, exceptions: ``, plainWord: /^\p{L}\p{Ll}*$/u });
  var r4 = (t3 = {}) => l3(n4, { minWordLength: t3.minWordLength === void 0 ? 4 : t3.minWordLength, minLeft: t3.minLeft === void 0 ? 2 : t3.minLeft, minRight: t3.minRight === void 0 ? 2 : t3.minRight });
  var i4 = r4();

  // src/cesures.js
  var import_fr = __toESM(require_fr2());
  var import_it = __toESM(require_it2());
  var lettres = (texte) => texte.match(/\p{L}/gu)?.length ?? 0;
  var decouper = (hyphenateSync, gauche, droite) => (word) => {
    const morceaux = [];
    for (const morceau of hyphenateSync(word).split("\xAD")) {
      const avant = morceaux.join("");
      if (morceaux.length > 0 && (lettres(avant) < gauche || lettres(word.slice(avant.length)) < droite)) {
        morceaux[morceaux.length - 1] += morceau;
      } else {
        morceaux.push(morceau);
      }
    }
    return morceaux;
  };
  var fr = decouper(import_fr.hyphenateSync, 2, 3);
  var it = decouper(import_it.hyphenateSync, 2, 2);

  // src/justifier.js
  var PARAGRAPHES = [
    "article > section.chapo > p",
    "article > section.texte > p",
    "article > section.texte > blockquote > p"
  ].join(", ");
  var EN_LIGNE = /* @__PURE__ */ new Set([
    "A",
    "ABBR",
    "ACRONYM",
    "B",
    "BDI",
    "BIG",
    "BR",
    "CITE",
    "CODE",
    "DEL",
    "DFN",
    "EM",
    "I",
    "INS",
    "KBD",
    "MARK",
    "Q",
    "S",
    "SAMP",
    "SMALL",
    "SPAN",
    "STRONG",
    "SUB",
    "SUP",
    "TIME",
    "U",
    "VAR"
  ]);
  var CESURES = { en: i3, es: i4, fr, it };
  var langueDe = (p3) => (p3.closest("[lang]")?.lang ?? "").slice(0, 2);
  var style = document.createElement("style");
  style.textContent = `
  p.fj-mesure { font-variant-ligatures: none; }
  p.fj-p { white-space: nowrap; text-align: left; }
  .fj-sonde { position: absolute; visibility: hidden; white-space: pre; }
  .fj-sonde.fj-capitales { font-variant-caps: small-caps; }
  .fj-ligne { display: flow-root; }
  .fj-trait::after { content: "-"; }
`;
  var largeurs = /* @__PURE__ */ new Map();
  var stats = {};
  var lignesRendues = [];
  var nombre = (valeur) => parseFloat(valeur) || 0;
  var defaire = (p3) => {
    for (const element of p3.querySelectorAll("br.fj, .fj-trait")) element.remove();
    for (const span of p3.querySelectorAll("span.fj")) span.replaceWith(...span.childNodes);
    if (p3.classList.contains("fj-dessous")) p3.style.removeProperty("clear");
    p3.classList.remove("fj-p", "fj-mesure", "fj-dessous");
    p3.normalize();
  };
  var annuler = (p3) => {
    defaire(p3);
    lignesRendues = lignesRendues.filter((ligne) => ligne.p !== p3);
  };
  var compter = () => {
    stats.paragraphes = new Set(lignesRendues.map(({ p: p3 }) => p3)).size;
    stats.lignes = lignesRendues.length;
    stats.lignesRelachees = lignesRendues.filter(({ ligne }) => ligne.isRelaxed).length;
  };
  var collecter = (p3) => {
    const segments = [[]];
    const parcours = document.createTreeWalker(p3, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let noeud = parcours.nextNode(); noeud; noeud = parcours.nextNode()) {
      if (noeud.nodeType === Node.TEXT_NODE) {
        if (noeud.data) segments.at(-1).push(noeud);
      } else if (noeud.tagName === "BR") {
        segments.push([]);
      } else if (!EN_LIGNE.has(noeud.tagName) || getComputedStyle(noeud).display !== "inline") {
        return null;
      }
    }
    return segments.filter((noeuds) => noeuds.some((noeud) => /\S/.test(noeud.data)));
  };
  var aDesBords = (element) => {
    const s3 = getComputedStyle(element);
    return ["paddingLeft", "paddingRight", "borderLeftWidth", "borderRightWidth", "marginLeft", "marginRight"].some((propriete) => nombre(s3[propriete]) !== 0) || ["::before", "::after"].some((pseudo) => !["none", "normal"].includes(getComputedStyle(element, pseudo).content));
  };
  var raisonIgnorer = (p3, calcule, segments) => {
    if (!["start", "left", "justify"].includes(calcule.textAlign)) return "alignement";
    if (calcule.direction !== "ltr") return "direction";
    if (!CESURES[langueDe(p3)]) return "langue";
    if (segments === null) return "contenu";
    if (segments.length === 0) return "vide";
    const enGras = (noeud) => p3.contains(noeud.parentElement.closest("b, strong, big"));
    if (segments.flat().every((noeud) => !/\S/.test(noeud.data) || enGras(noeud))) return "intertitre";
    return null;
  };
  var justifier = async () => {
    const debut = performance.now();
    Object.assign(stats, {
      paragraphes: 0,
      ignores: {},
      erreurs: 0,
      lignes: 0,
      lignesRelachees: 0,
      sondes: 0,
      flottants: 0,
      refaits: 0
    });
    const elements = [...document.querySelectorAll(PARAGRAPHES)];
    for (const p3 of elements) defaire(p3);
    lignesRendues = [];
    const visible = (p3) => {
      const rect = p3.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < 1.25 * innerHeight;
    };
    const premiers = elements.filter(visible);
    passage(premiers);
    stats.dureeEcran = Math.round(performance.now() - debut);
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));
    passage(elements.filter((p3) => !premiers.includes(p3)));
    stats.duree = Math.round(performance.now() - debut);
    return stats;
  };
  var passage = (elements) => {
    if (elements.length === 0) return;
    const ignorer = (raison) => stats.ignores[raison] = (stats.ignores[raison] ?? 0) + 1;
    const flottants = [...document.querySelectorAll("article > section.chapo *, article > section.texte *")].filter((element) => !element.closest("p") && getComputedStyle(element).float !== "none");
    const flottantsSur = (rect) => flottants.map((element) => {
      const r5 = element.getBoundingClientRect();
      const s3 = getComputedStyle(element);
      return {
        top: r5.top - nombre(s3.marginTop),
        bottom: r5.bottom + nombre(s3.marginBottom),
        left: r5.left - nombre(s3.marginLeft),
        right: r5.right + nombre(s3.marginRight),
        cote: s3.float
      };
    }).filter((r5) => r5.top < rect.bottom && r5.bottom > rect.top && r5.left < rect.right && r5.right > rect.left);
    const aCote = (p3) => flottants.length > 0 && flottantsSur(p3.getBoundingClientRect()).length > 0;
    const decrire = (p3) => {
      const calcule = getComputedStyle(p3);
      const noeuds = collecter(p3);
      const raison = raisonIgnorer(p3, calcule, noeuds);
      if (raison) return raison;
      const rect = p3.getBoundingClientRect();
      return {
        p: p3,
        noeuds,
        langue: langueDe(p3),
        largeur: rect.width - nombre(calcule.paddingLeft) - nombre(calcule.paddingRight) - nombre(calcule.borderLeftWidth) - nombre(calcule.borderRightWidth),
        flottant: aCote(p3),
        hauteurLigne: nombre(calcule.lineHeight) || 1.2 * nombre(calcule.fontSize),
        // première ligne en petites capitales (h2 + p:first-line dans perso.css)
        capitales: getComputedStyle(p3, "::first-line").fontVariantCaps === "small-caps"
      };
    };
    const cles = /* @__PURE__ */ new Map();
    const modeles = /* @__PURE__ */ new Map();
    const cle = (element) => {
      let valeur = cles.get(element);
      if (valeur === void 0) {
        const s3 = getComputedStyle(element);
        valeur = [
          s3.fontStyle,
          s3.fontVariant,
          s3.fontWeight,
          s3.fontStretch,
          s3.fontSize,
          s3.fontFamily,
          s3.letterSpacing,
          s3.wordSpacing,
          s3.textTransform,
          s3.fontFeatureSettings,
          s3.fontKerning
        ].join("|");
        cles.set(element, valeur);
        if (!modeles.has(valeur)) modeles.set(valeur, element);
      }
      return valeur;
    };
    const bords = /* @__PURE__ */ new Map();
    const decouper2 = (paragraphe) => {
      paragraphe.p.classList.add("fj-mesure");
      const noeuds = paragraphe.noeuds.flat();
      for (const element of paragraphe.p.querySelectorAll("*")) {
        if (element.tagName === "BR" || !aDesBords(element)) continue;
        const dernier = noeuds.findLast((noeud) => element.contains(noeud) && /\S/.test(noeud.data));
        if (dernier) bords.set(dernier, [...bords.get(dernier) ?? [], element]);
      }
      paragraphe.segments = paragraphe.noeuds.map((noeuds2) => ({
        noeuds: noeuds2,
        runs: noeuds2.flatMap((noeud) => {
          const style2 = cle(noeud.parentElement);
          if (!bords.has(noeud)) return [{ text: noeud.data, style: style2 }];
          const [, avant, mot, apres] = noeud.data.match(/^([\s\S]*?)(\S+)(\s*)$/);
          const run = { kind: "unbreakable", text: mot, style: style2, endEdge: 0, elements: bords.get(noeud) };
          return [avant && { text: avant, style: style2 }, run, apres && { text: apres, style: style2 }].filter(Boolean);
        })
      }));
    };
    const preparer = (segment, langue, mesure) => {
      const prepare_ = y2(segment.runs, mesure);
      return b2(prepare_, CESURES[langue], mesure);
    };
    const largeursBords = /* @__PURE__ */ new Map();
    const mesurer = (liste) => {
      const demandes = /* @__PURE__ */ new Map();
      for (const { segments, langue } of liste) {
        for (const segment of segments) {
          preparer(segment, langue, (texte, cle_) => {
            if (!largeurs.get(cle_)?.has(texte)) {
              if (!demandes.has(cle_)) demandes.set(cle_, /* @__PURE__ */ new Set());
              demandes.get(cle_).add(texte);
            }
            return 1;
          });
        }
      }
      const runs = liste.flatMap(({ segments }) => segments.flatMap((segment) => segment.runs));
      const elementsBords = [...new Set(runs.flatMap((run) => run.elements ?? []))].filter((element) => !largeursBords.has(element));
      const avecCapitales = liste.filter(({ capitales }) => capitales);
      if (demandes.size || elementsBords.length || avecCapitales.length) {
        const sonde = (parent, texte, classe = "") => {
          const span = document.createElement("span");
          span.className = `fj-sonde ${classe}`;
          span.textContent = texte;
          parent.append(span);
          return span;
        };
        const sondes = [];
        for (const [cle_, textes] of demandes) {
          for (const texte of textes) sondes.push([cle_, texte, sonde(modeles.get(cle_), texte)]);
        }
        const sondesCapitales = avecCapitales.map((paragraphe) => {
          const texte = paragraphe.p.textContent.replace(/\s+/g, " ").trim().slice(0, 200);
          return [paragraphe, sonde(paragraphe.p, texte), sonde(paragraphe.p, texte, "fj-capitales")];
        });
        const sondesBords = elementsBords.map((element) => {
          const copie = element.cloneNode(false);
          copie.removeAttribute("id");
          copie.classList.add("fj-sonde");
          element.after(copie);
          return [element, copie];
        });
        for (const [cle_, texte, span] of sondes) {
          if (!largeurs.has(cle_)) largeurs.set(cle_, /* @__PURE__ */ new Map());
          largeurs.get(cle_).set(texte, span.getBoundingClientRect().width);
        }
        for (const [paragraphe, minuscules, capitales] of sondesCapitales) {
          paragraphe.rapportCapitales = capitales.getBoundingClientRect().width / minuscules.getBoundingClientRect().width || 1;
        }
        for (const [element, copie] of sondesBords) {
          const s3 = getComputedStyle(element);
          largeursBords.set(element, copie.getBoundingClientRect().width + nombre(s3.marginLeft) + nombre(s3.marginRight));
        }
        for (const span of document.querySelectorAll(".fj-sonde")) span.remove();
        stats.sondes += sondes.length;
      }
      for (const run of runs) {
        if (run.elements) run.endEdge = run.elements.reduce((total, element) => total + largeursBords.get(element), 0);
      }
    };
    const rendus = /* @__PURE__ */ new Map();
    const traiter = (paragraphe, largeursLignes) => {
      try {
        const lignes = paragraphe.segments.map((segment) => {
          segment.prepare = preparer(segment, paragraphe.langue, (texte, cle_) => largeurs.get(cle_).get(texte));
          const cibles = largeursLignes.length ? largeursLignes : [paragraphe.largeur];
          const largeursSolveur = segment === paragraphe.segments[0] && paragraphe.capitales ? [cibles[0] / paragraphe.rapportCapitales, ...cibles.length > 1 ? cibles.slice(1) : cibles] : cibles;
          const resultat = le(segment.prepare, largeursSolveur).lines;
          const lignesSegment = resultat.map((ligne, i5) => ({ ligne, cible: cibles[Math.min(i5, cibles.length - 1)] }));
          largeursLignes = cibles.slice(resultat.length);
          return lignesSegment;
        });
        rendre(paragraphe, lignes);
        rendus.set(paragraphe.p, paragraphe);
      } catch (erreur) {
        annuler(paragraphe.p);
        stats.erreurs++;
        console.error("justifier", paragraphe.p, erreur);
      }
    };
    const largeursACote = ({ p: p3, largeur, hauteurLigne }) => {
      const mesurerLignes = () => {
        const blocs = Array.from({ length: Math.ceil(p3.getBoundingClientRect().height / hauteurLigne) + 4 }, () => {
          const bloc = document.createElement("span");
          bloc.className = "fj-ligne";
          bloc.style.height = `${hauteurLigne}px`;
          return bloc;
        });
        p3.prepend(...blocs);
        const rects2 = blocs.map((bloc) => bloc.getBoundingClientRect());
        for (const bloc of blocs) bloc.remove();
        return rects2;
      };
      const assez = (rect2) => rect2.width > 4 * hauteurLigne;
      let rects = mesurerLignes();
      const premier = rects.findIndex(assez);
      const rect = p3.getBoundingClientRect();
      const s3 = getComputedStyle(p3);
      const haut = rect.top + nombre(s3.paddingTop) + nombre(s3.borderTopWidth);
      if (premier !== 0 || rects[0].top > haut + 0.5) {
        const bas = premier === -1 ? Infinity : rects[premier].top;
        const cotes = new Set(flottantsSur({ top: haut, bottom: bas, left: rect.left, right: rect.right }).map(({ cote }) => cote));
        if (cotes.size > 0) {
          p3.style.clear = cotes.size > 1 ? "both" : [...cotes][0];
          p3.classList.add("fj-dessous");
          rects = mesurerLignes();
        }
      }
      return rects.filter(assez).map((r5) => Math.min(largeur, r5.width));
    };
    const refaire = (p3) => {
      annuler(p3);
      const paragraphe = decrire(p3);
      if (typeof paragraphe === "string") return null;
      decouper2(paragraphe);
      mesurer([paragraphe]);
      stats.refaits++;
      return paragraphe;
    };
    const paragraphes = [];
    for (const p3 of elements) {
      const paragraphe = decrire(p3);
      if (typeof paragraphe === "string") ignorer(paragraphe);
      else paragraphes.push(paragraphe);
    }
    for (const paragraphe of paragraphes) decouper2(paragraphe);
    mesurer(paragraphes);
    for (const paragraphe of paragraphes.filter(({ flottant }) => !flottant)) traiter(paragraphe, []);
    if (flottants.length > 0) {
      const enAttente = new Map(paragraphes.filter(({ flottant }) => flottant).map((paragraphe) => [paragraphe.p, paragraphe]));
      let deplaces = false;
      for (const p3 of document.querySelectorAll(PARAGRAPHES)) {
        let paragraphe = enAttente.get(p3);
        if (paragraphe || rendus.has(p3)) deplaces = true;
        else if (!deplaces) continue;
        if (!paragraphe && !p3.classList.contains("fj-p")) continue;
        const aCoteDUnFlottant = aCote(p3);
        if (!paragraphe && !aCoteDUnFlottant) continue;
        paragraphe ??= refaire(p3);
        if (!paragraphe) continue;
        if (aCoteDUnFlottant) stats.flottants++;
        traiter(paragraphe, aCoteDUnFlottant ? largeursACote(paragraphe) : []);
      }
    }
    const aCorriger = lignesRendues.filter(({ p: p3, spans }) => rendus.get(p3)?.capitales && p3.matches(".fj-p") && spans[0] === p3.querySelector("span.fj"));
    const corrections = aCorriger.map((ligne) => [ligne, ecart(ligne)]);
    for (const [{ spans, ligne }, valeur] of corrections) {
      const espaces = (spans.map((span) => span.textContent).join("").trim().match(/[ \u00A0]+/g) ?? []).length;
      if (espaces === 0 || ligne.isLast) continue;
      for (const span of spans) span.style.wordSpacing = `${nombre(span.style.wordSpacing) - valeur / espaces}px`;
    }
    compter();
  };
  var ecart = ({ p: p3, ligne, cible, spans, dernier }) => {
    const debut = spans[0].getBoundingClientRect().left + ligne.startHang;
    const bas = [...dernier.getClientRects()].at(-1);
    let fin = bas.right;
    for (let element = dernier.parentElement; element !== p3; element = element.parentElement) {
      const rect = [...element.getClientRects()].at(-1);
      if (Math.abs(rect.bottom - bas.bottom) < bas.height / 2) fin = Math.max(fin, rect.right);
    }
    return fin - debut - cible - ligne.endHang;
  };
  var ecarts = () => lignesRendues.map((rendue) => ({
    ecart: ecart(rendue),
    cible: rendue.cible,
    largeur: rendue.ligne.width,
    debut: rendue.spans[0].getBoundingClientRect().left,
    derniere: rendue.ligne.isLast,
    relachee: rendue.ligne.isRelaxed,
    espaceMots: rendue.ligne.wordSpacing,
    premiereApresIntertitre: rendue.spans[0] === rendue.p.querySelector("span.fj") && rendue.p.matches("h2 + p")
  }));
  var retourALaLigne = (sansEspace) => {
    const br = document.createElement("br");
    br.className = "fj";
    if (sansEspace) br.setAttribute("aria-hidden", "true");
    return br;
  };
  var rendre = ({ p: p3, segments }, lignesParSegment) => {
    p3.classList.add("fj-p");
    segments.forEach(({ noeuds, prepare: pr }, index) => {
      const lignes = lignesParSegment[index];
      const bornes = lignes.map(({ ligne }) => [
        pr.starts[ligne.start] + (ligne.startOffset ?? 0),
        pr.starts[ligne.end - 1] + (ligne.endOffset ?? pr.words[ligne.end - 1].length)
      ]);
      const rendues = lignes.map((l4) => ({ p: p3, ...l4, spans: [] }));
      let i5 = 0;
      let fin = 0;
      let retour = false;
      for (const noeud of noeuds) {
        const debut = fin;
        fin += noeud.data.length;
        const base = getComputedStyle(noeud.parentElement);
        const morceaux = [];
        let position = debut;
        while (position < fin) {
          if (i5 >= lignes.length || position < bornes[i5][0]) {
            const suite2 = i5 >= lignes.length ? fin : Math.min(fin, bornes[i5][0]);
            morceaux.push(document.createTextNode(noeud.data.slice(position - debut, suite2 - debut)));
            position = suite2;
            if (retour && i5 < lignes.length && position === bornes[i5][0]) {
              morceaux.push(retourALaLigne(false));
              retour = false;
            }
            continue;
          }
          const { ligne } = lignes[i5];
          const suite = Math.min(fin, bornes[i5][1]);
          if (retour) {
            morceaux.push(retourALaLigne(true));
            retour = false;
          }
          if (suite > position) {
            const span = document.createElement("span");
            span.className = "fj";
            span.textContent = noeud.data.slice(position - debut, suite - debut);
            span.style.wordSpacing = `${nombre(base.wordSpacing) + ligne.wordSpacing}px`;
            span.style.letterSpacing = `${nombre(base.letterSpacing) + ligne.letterSpacing}px`;
            if (position === bornes[i5][0] && ligne.startHang) span.style.marginLeft = `${-ligne.startHang}px`;
            rendues[i5].spans.push(span);
            rendues[i5].dernier = span;
            morceaux.push(span);
          }
          position = suite;
          if (position === bornes[i5][1]) {
            if (i5 < lignes.length - 1 && ligne.isHyphenated) {
              const trait = document.createElement("span");
              trait.className = "fj-trait";
              trait.setAttribute("aria-hidden", "true");
              rendues[i5].dernier = trait;
              morceaux.push(trait);
            }
            retour = i5 < lignes.length - 1;
            i5++;
          }
        }
        noeud.replaceWith(...morceaux);
      }
      lignesRendues.push(...rendues);
    });
  };
  var copier = (event) => {
    if (event.target instanceof Element && event.target.closest("input, textarea")) return;
    const selection = getSelection();
    if (!selection || selection.isCollapsed || !event.clipboardData) return;
    const plages = Array.from({ length: selection.rangeCount }, (_3, i5) => selection.getRangeAt(i5));
    const justifies = [...document.querySelectorAll("p.fj-p")];
    if (!plages.some((plage) => justifies.some((p3) => plage.intersectsNode(p3)))) return;
    const copie = document.createElement("div");
    for (const plage of plages) copie.append(plage.cloneContents());
    defaire(copie);
    for (const p3 of copie.querySelectorAll(".fj-p")) defaire(p3);
    for (const element of copie.querySelectorAll("[href]")) element.setAttribute("href", element.href);
    for (const element of copie.querySelectorAll("[src]")) element.setAttribute("src", element.src);
    copie.style.cssText = "position: fixed; top: 0; left: -10000px; width: 1000px;";
    document.body.append(copie);
    const texte = copie.innerText;
    copie.remove();
    event.clipboardData.setData("text/plain", texte);
    event.clipboardData.setData("text/html", copie.innerHTML);
    event.preventDefault();
  };
  var file = Promise.resolve();
  var termine = () => file;
  var relancer = () => file = file.then(justifier).catch((erreur) => console.error("justifier", erreur));
  var demarrer = () => {
    if (!document.querySelector(PARAGRAPHES)) return;
    document.head.append(style);
    document.fonts.ready.then(() => {
      relancer();
      let largeur = document.querySelector("article")?.clientWidth;
      const observateur = new ResizeObserver(() => {
        const nouvelle = document.querySelector("article")?.clientWidth;
        if (nouvelle === largeur) return;
        largeur = nouvelle;
        requestAnimationFrame(relancer);
      });
      for (const section of document.querySelectorAll("article > section.chapo, article > section.texte")) {
        observateur.observe(section);
      }
    });
    addEventListener("beforeprint", () => {
      for (const p3 of document.querySelectorAll(PARAGRAPHES)) defaire(p3);
    });
    addEventListener("afterprint", relancer);
    document.addEventListener("copy", copier);
  };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
  return __toCommonJS(justifier_exports);
})();
/*! Bundled license information:

fast-justify/dist/errors.js:
fast-justify/dist/solve.js:
fast-justify/dist/index.js:
fast-justify/dist/hyphenator.js:
  (**
   * @license fast-justify
   *
   * Copyright (c) Aiden Bai
   * Copyright (c) Kit Langton
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

fast-justify/dist/english.js:
  (**
   * @license fast-justify
   *
   * Copyright (c) Aiden Bai
   * Copyright (c) Kit Langton
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
  (*! Generated by scripts/patterns.ts from hyph-utf8's hyph-en-us.tex.
  * title: Hyphenation patterns for American English
  * copyright: Copyright (C) 1990, 2004, 2005 Gerard D.C. Kuiken
  * notice: This file is part of the hyph-utf8 package.
  *     See http://www.hyphenation.org/tex for more information.
  * language:
  *     name: English, American spelling
  *     tag: en-us
  * version: 2005-05-30
  * authors:
  *   -
  *     name: Gerard D.C. Kuiken
  * licence:
  *     text: >
  *         Copying and distribution of this file, with or without modification,
  *         are permitted in any medium without royalty provided the copyright
  *         notice and this notice are preserved.
  *)

fast-justify/dist/spanish.js:
  (**
   * @license fast-justify
   *
   * Copyright (c) Aiden Bai
   * Copyright (c) Kit Langton
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
  (*! Generated by scripts/patterns.ts from hyph-utf8's hyph-es.tex.
  * copyright: Copyright (C) 1993, 1997 Javier Bezos, 2001-2019 Javier Bezos, CervanTeX
  * title: Hyphenation patterns for Spanish
  * notice: This file is part of the hyph-utf8 package.
  *     See http://www.hyphenation.org/tex for more information.
  * language:
  *     name: Spanish
  *     tag: es
  * version: 5.0 2019-09-24
  * authors:
  *   -
  *     name: Javier Bezos
  * licence:
  *     name: MIT/X11
  *     url: https://opensource.org/licenses/MIT
  *     text: >
  *         Permission is hereby granted, free of charge, to any person obtaining a copy
  *         of this software and associated documentation files (the "Software"), to deal
  *         in the Software without restriction, including without limitation the rights
  *         to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  *         copies of the Software, and to permit persons to whom the Software is
  *         furnished to do so, subject to the following conditions:
  *
  *         The above copyright notice and this permission notice shall be included in
  *         all copies or substantial portions of the Software.
  *
  *         THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  *         IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  *         FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  *         AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  *         LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  *         OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  *         SOFTWARE.
  *)
*/
