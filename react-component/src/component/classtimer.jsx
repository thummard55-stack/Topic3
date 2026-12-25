import { Component } from "react";

class ClassTimer extends Component{
    constructor(props){
        super(props);

        this.state={seconds:0};
    }

    componentDidMount(){
        console.log("Timer Mounted");

        this.interval=setInterval(()=>{
            this.setState(prev=>({
                seconds:prev.seconds+1
            }));
        },1000);
    }

    componentDidUpdate(){
        console.log("Timer Upadate ",this.state.seconds);
    }

    componentWillUnmount(){
        console.log("Timer Unmounted");
        clearInterval(this.interval);
    }

    render(){
        return(
            <div className="card shadow-lg border-0 tect-center p-4">
                <h3 className="text-primary">Class Component Timer </h3>
                <h1 className="display-1 fw-bold text-success">{this.state.seconds}</h1>

                <p className="text-muted">Seconds</p>

                <span className="badge bg-primary">Class Lifecycle Methods</span>
            </div>
        );
    }
}

export default ClassTimer;