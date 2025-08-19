class Counter {
  constructor() {
    this.count = 0
    this.counterElement = document.getElementById("counter")
    this.incrementBtn = document.getElementById("incrementBtn")
    this.decrementBtn = document.getElementById("decrementBtn")
    this.resetBtn = document.getElementById("resetBtn")

    this.init()
  }

  init() {
    // Button event listeners
    this.incrementBtn.addEventListener("click", () => this.increment())
    this.decrementBtn.addEventListener("click", () => this.decrement())
    this.resetBtn.addEventListener("click", () => this.reset())

    // Keyboard event listeners
    document.addEventListener("keydown", (e) => this.handleKeyPress(e))

    this.updateDisplay()
  }

  increment() {
    this.count++
    this.updateDisplay()
    this.animateCounter()
  }

  decrement() {
    this.count--
    this.updateDisplay()
    this.animateCounter()
  }

  reset() {
    this.count = 0
    this.updateDisplay()
    this.animateCounter()
  }

  updateDisplay() {
    this.counterElement.textContent = this.count
  }

  animateCounter() {
    this.counterElement.classList.add("animate")
    setTimeout(() => {
      this.counterElement.classList.remove("animate")
    }, 300)
  }

  handleKeyPress(event) {
    switch (event.key) {
      case "ArrowUp":
      case "+":
      case "=":
        event.preventDefault()
        this.increment()
        break
      case "ArrowDown":
      case "-":
      case "_":
        event.preventDefault()
        this.decrement()
        break
      case "r":
      case "R":
        event.preventDefault()
        this.reset()
        break
    }
  }
}

// Initialize the counter when the page loads
document.addEventListener("DOMContentLoaded", () => {
  new Counter()
})
