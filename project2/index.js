// Write your code here
import {Component} from 'react'

import './index.css'

class Stopwatch extends Component {
  state = {
    seconds: 0,
    isPaused: false,
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  onStart = () => {
    const {isPaused} = this.state
    if (!isPaused) {
      this.timerId = setInterval(() => {
        this.setState(prevState => ({seconds: prevState.seconds + 1}))
      }, 1000)
    }
    this.setState(prevState => ({isPaused: !prevState.isPaused}))
  }
  onStop = () => {
    clearInterval(this.timerId)
    this.setState({isPaused: false})
  }

  onReset = () => {
    clearInterval(this.timerId)
    this.setState({
      isPaused: false,
      seconds: 0,
    })
  }

  onRenderMinute = () => {
    const {seconds} = this.state
    const Minute = Math.floor(seconds / 60)
    return Minute < 10 ? `0${Minute}` : `${Minute}`
  }

  onRenderSeconds = () => {
    const {seconds} = this.state
    const seconds1 = Math.floor(seconds % 60)

    return seconds1 < 10 ? `0${seconds1}` : `${seconds1}`
  }

  render() {
    const {seconds} = this.state
    return (
      <div className="main-container">
        <div className="container">
          <h1 className="head">Stopwatch</h1>
          <div className="timer">
            <img
              src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
              alt="stopwatch"
              className="stopwatch"
            />
            <p className="Timer">Timer</p>
          </div>
          <h1 className="time">
            {this.onRenderMinute()}:{this.onRenderSeconds()}
          </h1>
          <div className="btn-container">
            <button className="btn-start" onClick={this.onStart}>
              Start
            </button>
            <button className="btn-stop" onClick={this.onStop}>
              Stop
            </button>
            <button className="btn-reset" onClick={this.onReset}>
              Reset
            </button>
          </div>
        </div>
      </div>
    )
  }
}
export default Stopwatch
