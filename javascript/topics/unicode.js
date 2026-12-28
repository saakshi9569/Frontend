let str  = "ABC";
console.log("charCodeAt: ",str.charCodeAt(0));
console.log("charCodeAt: ",str.charCodeAt(1));
console.log("codePointAt: ", str.codePointAt(0)); //gives the complete Unicode code point.
console.log("fromCharCode: ",String.fromCharCode(65));
console.log("escape seq: ","\u0041");

/*
charCodeAt:  65
charCodeAt:  66
codePointAt:  65
fromCharCode:  A
escape seq:  A
 */
