let lastQuoteIndex = -1; 

function randomQuotes() {
    var quotes = [
        "“Be yourself; everyone else is already taken.”",
        "“I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.”",
        "“So many books, so little time.”",
        "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
        "“A room without books is like a body without a soul.”",
        "“Be who you are and say what you feel, because those who mind don't matter and those who matter don't mind.”",
        "“You've gotta dance like there's nobody watching, love like you'll never be hurt, sing like there's nobody listening.”",
        "“You know you're in love when you can't fall asleep because reality is finally better than your dreams.”",
        "“You only live once, but if you do it right, once is enough.”",
        "“Be the change that you wish to see in the world.”",
        "“In three words I can sum up everything I've learned about life: it goes on.”"
    ];

    var authors = [
        "-- Oscar Wilde",
        "-- Marilyn Monroe",
        "-- Frank Zappa",
        "-- Albert Einstein",
        "-- Marcus Tullius Cicero",
        "-- Bernard M. Baruch",
        "-- William W. Purkey",
        "-- Dr. Seuss",
        "-- Mae West",
        "-- Mahatma Gandhi",
        "-- Robert Frost"
    ];

    let newQuoteIndex;
    do {
        newQuoteIndex = Math.floor(Math.random() * quotes.length);
    } while (newQuoteIndex === lastQuoteIndex);

    lastQuoteIndex = newQuoteIndex;

    document.getElementById("quote").innerHTML = quotes[newQuoteIndex];
    document.getElementById("author").innerHTML = authors[newQuoteIndex];
}


document.getElementById("new-quote").addEventListener("click", randomQuotes);
