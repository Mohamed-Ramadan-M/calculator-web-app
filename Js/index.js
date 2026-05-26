const body = document.querySelector("body")
const header = document.querySelector(".container .title")
const bigCircle = document.querySelector(".container .title .theme .theme-toggle .bigCircle")
const smallCircle = document.querySelector(".smallCircle")
const output = document.querySelector(".result")
const output2 = document.querySelector(".container .output")
const input = document.querySelector(".container .input")
const buttons = document.querySelectorAll(".input .row button")
const del = document.querySelector(".container .input #first button:last-child")
const resetButton = document.querySelector(".container .input #fifth button:first-child")
const equalButton = document.querySelector(".container .input #fifth button:last-child")

let sign = []
let val1 = []
let counter = 1
// move the small circle and change the theme
smallCircle.addEventListener("click", function () {
    if (counter == 1) {
        this.style.left = "-7px"
        counter++
        body.style.backgroundColor = "hsl(222, 26%, 31%)"
        // body.style.backgroundColor = "hsl(0, 0%, 90%)"
        header.style.color = "hsl(0, 0%, 100%)"
        bigCircle.style.backgroundColor = "hsl(224, 36%, 15%)"
        smallCircle.style.backgroundColor = "hsl(6, 63%, 50%)"
        output2.style.backgroundColor = "hsl(223, 31%, 20%)"
        output2.style.color = "hsl(0, 0%, 100%)"
        input.style.backgroundColor = "hsl(223, 31%, 20%)"
        input.style.color = "hsl(0, 0%, 0%)"
        buttons.forEach(ele => {
            ele.style.backgroundColor = "hsl(0, 0%, 90%)"
            ele.style.color = "hsl(0, 0%, 0%)"
        })
        del.style.backgroundColor = "hsl(225, 21%, 49%)"
        del.style.color = "hsl(0, 0%, 100%)"
        resetButton.style.backgroundColor = "hsl(225, 21%, 49%)"
        resetButton.style.color = "hsl(0, 0%, 100%)"
        equalButton.style.backgroundColor = "hsl(6, 63%, 50%)"
        equalButton.style.color = "hsl(0, 0%, 100%)"
    } else if (counter == 2) {
        this.style.left = "11px"
        counter++
        body.style.backgroundColor = "hsl(0, 0%, 90%)"
        header.style.color = "hsl(0, 0%, 0%)"
        bigCircle.style.backgroundColor = "hsl(0, 5%, 81%)"
        smallCircle.style.backgroundColor = "hsl(25, 98%, 40%)"
        output2.style.backgroundColor = "hsl(0, 0%, 93%)"
        output2.style.color = "hsl(0, 0%, 0%)"
        input.style.backgroundColor = "hsl(0, 5%, 81%)"
        input.style.color = "hsl(0, 0%, 0%)"
        buttons.forEach(ele => {
            ele.style.backgroundColor = "hsl(0, 0%, 90%)"
            ele.style.color = "hsl(0, 0%, 0%)"
        })
        del.style.backgroundColor = "hsl(185, 42%, 37%)"
        del.style.color = "hsl(0, 0%, 100%)"
        resetButton.style.backgroundColor = "hsl(185, 42%, 37%)"
        resetButton.style.color = "hsl(0, 0%, 100%)"
        equalButton.style.backgroundColor = "hsl(25, 98%, 40%)"
        equalButton.style.color = "hsl(0, 0%, 100%)"
    } else if (counter == 3) {
        this.style.left = "37px"
        counter = 1
        body.style.backgroundColor = "hsl(268, 75%, 9%)"
        header.style.color = "hsl(52, 100%, 62%)"
        bigCircle.style.backgroundColor = "hsl(268, 71%, 12%)"
        smallCircle.style.backgroundColor = "hsl(176, 100%, 44%)"
        output2.style.backgroundColor = "hsl(268, 71%, 12%)"
        output2.style.color = "hsl(52, 100%, 62%)"
        input.style.backgroundColor = " hsl(268, 71%, 12%)"
        input.style.color = "hsl(52, 100%, 62%)"
        buttons.forEach(ele => {
            ele.style.backgroundColor = "hsl(281, 89%, 26%)"
            ele.style.color = "hsl(52, 100%, 62%)"
        })
        del.style.backgroundColor = "hsl(285, 91%, 52%)"
        del.style.color = "hsl(0, 0%, 100%)"
        resetButton.style.backgroundColor = "hsl(285, 91%, 52%)"
        resetButton.style.color = "hsl(0, 0%, 100%)"
        equalButton.style.backgroundColor = "hsl(176, 100%, 44%)"
        equalButton.style.color = "hsl(0, 0%, 100%)"
    }
})

// show num on output and do calculations
buttons.forEach(ele => {
    ele.addEventListener("click", function () {
        if (this.innerHTML == "DEL") {
            if (output.innerHTML.length > 0) {
                output.innerHTML = output.innerHTML.slice(0, -1)
            } else {
                output.innerHTML = ""
            }
        } else if (this.innerHTML == "RESET") {
            sign = []
            val1 = []
            output.innerHTML = ""
        } else if (this.innerHTML == "*" || this.innerHTML == "/" || this.innerHTML == "+" || this.innerHTML == "-") {
            val1.push(parseFloat(output.innerHTML))
            sign.push(this.innerHTML)
            output.innerHTML = ""
        } else if (this.innerHTML == "=") {
            val1.push(parseFloat(output.innerHTML))

            for (let i = 0; i < val1.length - 1; i++) {
                val1[0] = eval(val1[0] + sign[i] + val1[i + 1])
            }

            if (val1[0] == "Infinity") {
                val1[0] = ""
                window.alert("cannot divide by zero")
            } else if (isNaN(val1[0])) {
                val1[0] = ""
                window.alert("enter a valid number")
                output.innerHTML = ""
                sign = []
                val1 = []
                return
            }

            output.innerHTML = val1[0]
            sign = []
            val1 = []

        } else {
            output.innerHTML += this.innerHTML
        }
    })
})

