// Write your code here
import {Component} from 'react'

import './index.css'

class Stopwatch extends Component {
  state = {minutes: 0, seconds: 0, isRunning: false}

  interval = null

  formatTime = () => {
    const {minutes, seconds} = this.state
    const stringifyMinutes = minutes > 9 ? minutes : `0${minutes}`
    const stringifySeconds = seconds > 9 ? seconds : `0${seconds}`
    return `${stringifyMinutes}:${stringifySeconds}`
  }

  startTimer = () => {
    const {minutes, seconds} = this.state
    this.interval = setInterval(() => {
      this.setState(prevState => {
        if (prevState.seconds === 60) {
          return {seconds: 0, minutes: prevState.minutes + 1}
        }
        return {seconds: prevState.seconds + 1}
      })
    }, 1000)
    this.setState({isRunning: true})
  }

  stopTimer = () => {
    clearInterval(this.interval)
    this.setState({isRunning: false})
  }

  resetTimer = () => {
    clearInterval(this.interval)
    this.setState({seconds: 0, minutes: 0, isRunning: false})
  }

  render() {
    const {minutes, seconds} = this.state
    return (
      <div className="stopwatch-container">
        <h1 className="heading">Stopwatch</h1>
        <div className="timer-container">
          <div className="time-title">
            <img
              src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
              alt="stopwatch"
              className="image-1"
            />
            Timer
          </div>
          <h1 className="countdown">{this.formatTime()}</h1>
          <div className="button-container">
            <button
              className="start-btn btn"
              type="button"
              onClick={this.startTimer}
            >
              Start
            </button>
            <button
              className="stop-btn btn"
              type="button"
              onClick={this.stopTimer}
            >
              Stop
            </button>
            <button
              className="reset-btn btn"
              type="button"
              onClick={this.resetTimer}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
