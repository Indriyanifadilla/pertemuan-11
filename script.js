class Search {

    constructor(data){
        this.data = data;
    }

    equal(text, keyword){
        return text.toLowerCase().indexOf(keyword.toLowerCase()) === -1;
    }

    byTitle(keyword){

        this.data.forEach(book => {

            let title =
                book.querySelector(".title").innerText;

            if(this.equal(title, keyword))
                book.style.display = "none";
            else
                book.style.display = "";

        });
    }

    byAuthor(keyword){

        this.data.forEach(book => {

            let author =
                book.querySelector(".author").innerText;

            if(this.equal(author, keyword))
                book.style.display = "none";
            else
                book.style.display = "";

        });
    }

    byPublisher(keyword){

        this.data.forEach(book => {

            let publisher =
                book.querySelector(".publisher").innerText;

            if(this.equal(publisher, keyword))
                book.style.display = "none";
            else
                book.style.display = "";

        });
    }

    byTitleYear(keyword, year){

        this.data.forEach(book => {

            let title =
                book.querySelector(".title").innerText;

            let bookYear =
                book.querySelector(".year").innerText;

            let matchTitle =
                title.toLowerCase()
                     .includes(keyword.toLowerCase());

            let matchYear =
                year === "" || bookYear === year;

            if(matchTitle && matchYear)
                book.style.display = "";
            else
                book.style.display = "none";

        });
    }
}

let keyword =
    document.querySelector("#keyword");

let year =
    document.querySelector("#year");

function searching(){

    let books =
        document.querySelectorAll(".book");

    let search =
        new Search(books);

    let filter =
        document.querySelector(
            'input[name="filter"]:checked'
        ).value;

    if(filter === "title")
        search.byTitle(keyword.value);

    else if(filter === "author")
        search.byAuthor(keyword.value);

    else if(filter === "publisher")
        search.byPublisher(keyword.value);

    else if(filter === "titleyear")
        search.byTitleYear(
            keyword.value,
            year.value
        );
}

keyword.addEventListener(
    "keyup",
    searching
);

year.addEventListener(
    "keyup",
    searching
);

document
.querySelectorAll('input[name="filter"]')
.forEach(radio => {

    radio.addEventListener("change", () => {

        if(radio.value === "titleyear" &&
           radio.checked){

            year.disabled = false;

        }else{

            year.disabled = true;
            year.value = "";
        }

        searching();

    });

});