let book = {
title: "The hobbit",       
author: " J.R.R.Tolkien",
pages: 320,
isread: true,
summarize: function() {
console.log(this.title+"by"+this.author+"is"+this.pages+"pages long" );

}
}
console.log(book.summarize());
book.isread = false
