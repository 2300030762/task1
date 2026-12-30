import React from 'react';

class ClassLifecycleDemo extends React.Component {
  constructor(props) {
    super(props);
    this.state = { ticks: 0 };
  }

  componentDidMount() {
    console.log('ClassLifecycleDemo: componentDidMount');
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.ticks !== this.state.ticks) {
      console.log('ClassLifecycleDemo: componentDidUpdate', this.state.ticks);
    }
  }

  componentWillUnmount() {
    console.log('ClassLifecycleDemo: componentWillUnmount');
  }

  render() {
    return (
      <div className="card">
        <h3>Class Lifecycle Component</h3>
        <p>Ticks: {this.state.ticks}</p>
        <button onClick={() => this.setState((s) => ({ ticks: s.ticks + 1 }))}>
          Update State
        </button>
      </div>
    );
  }
}

export default ClassLifecycleDemo;
