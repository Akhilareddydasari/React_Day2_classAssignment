import { Component } from "react";

class ChangeState extends Component {
    constructor(props) {
        super(props);
        this.state = {
            name: 'Vinod Kumar',
            age: 34,
            location: 'Coimbatore'
        };
    }

    change = () => {
        this.setState({
            name: 'Raveena Tagore',
            age: 36,
            location: 'Mumbai'
        });
    }

    render() {
        return (
            <div>
                <h1>Change the State value using setState()</h1>
                <p>Name: {this.state.name}</p>
                <p>Age: {this.state.age}</p>
                <p>Location: {this.state.location}</p>
                <button type="button" onClick={this.change}> 
                    Click here to Change the values
                </button>
            </div>
        );
    }
}

export default ChangeState;