class TimeCalculator {
    private targetTime: Date; 
    private progDays: HTMLProgressElement;
    private progHours: HTMLProgressElement;
    private progMinutes: HTMLProgressElement;
    private progSeconds: HTMLProgressElement;
    private progMiliseconds: HTMLProgressElement;
    private progTotalDay: HTMLProgressElement;
    private progTotalYear: HTMLProgressElement;
    private spanDays: HTMLSpanElement;
    private spanHours: HTMLSpanElement;
    private spanMinutes: HTMLSpanElement;
    private spanSeconds: HTMLSpanElement;
    private spanMiliseconds: HTMLSpanElement;
    private timeText: HTMLSpanElement;

    constructor(targetTime = new Date(new Date().getFullYear()+1, 0,1,0,0,0,0)) {
        this.progDays = document.getElementById("progDays") as HTMLProgressElement
        this.progHours = document.getElementById("progHours")as HTMLProgressElement
        this.progMinutes = document.getElementById("progMinutes")as HTMLProgressElement
        this.progSeconds = document.getElementById("progSeconds")as HTMLProgressElement
        this.progMiliseconds = document.getElementById("progMiliseconds")as HTMLProgressElement
        this.progTotalDay = document.getElementById("progTotalDay")as HTMLProgressElement
        this.progTotalYear = document.getElementById("progTotalYear")as HTMLProgressElement
        this.spanDays = document.getElementById("spanDays") as HTMLSpanElement;
        this.spanHours = document.getElementById("spanHours") as HTMLSpanElement;
        this.spanMinutes = document.getElementById("spanMinutes") as HTMLSpanElement;
        this.spanSeconds = document.getElementById("spanSeconds") as HTMLSpanElement;
        this.spanMiliseconds = document.getElementById("spanMiliseconds") as HTMLSpanElement;
        this.timeText = document.getElementById("timeText") as HTMLSpanElement;
        console.log(targetTime);
        this.changeTargetTime(targetTime)
        setTimeout(this.startTimer.bind(this),100);
    }

    startTimer() {
        setInterval(this.updateTime.bind(this),1)
    }

    checkLeapYear(year): boolean {
        if (year % 100 === 0) {
            return year % 400 === 0;
        } else {
            return year % 4 === 0
        }
    }

    changeTargetTime(targetTime = new Date(new Date().getFullYear()+1, 0,1,0,0,0,0)) {
        this.targetTime = targetTime;
        if (this.checkLeapYear(this.targetTime.getFullYear())) {
            this.progDays.max = 366
        } else {
            this.progDays.max = 365
        }
        this.progTotalYear.max = (((this.progDays.max * 24 + this.progHours.max) * 60 + this.progMinutes.max) * 60 + this.progSeconds.max)*1000 + this.progMiliseconds.max
        this.targetTime = targetTime;
    }

    updateTime() {
        console.log("UPDATE");
        let diff = this.targetTime.getTime() - new Date().getTime()
        if (diff < 0) {
            //Reset
            alert("ŠŤASTNÝ NOVÝ ROK!")
            this.changeTargetTime();
        }

        let totalYear = diff;
        let totalDay = diff;
        let days = 0
        let hours = 0
        let minutes = 0
        let seconds = 0
        let miliseconds = 0
        while (diff >= 86400000) {
            days++;
            diff -= 86400000;
        }
        totalDay = diff;
        while (diff >= 3600000) {
            hours++;
            diff -= 3600000;
        }
        while (diff >= 60000) {
            minutes++;
            diff -= 60000;
        }
        while (diff >= 1000) {
            seconds++;
            diff -= 1000;
        }
        miliseconds = diff;
        
        this.progDays.value = days;
        this.progHours.value = hours;
        this.progMinutes.value = minutes;
        this.progSeconds.value = seconds;
        this.progMiliseconds.value = miliseconds;
        this.progTotalYear.value = totalYear;
        this.progTotalDay.value = totalDay;
        this.spanDays.innerHTML = this.formatZeros(String(days),3);
        this.spanHours.innerHTML = this.formatZeros(String(hours),2);
        this.spanMinutes.innerHTML = this.formatZeros(String(minutes),2);
        this.spanSeconds.innerHTML = this.formatZeros(String(seconds),2);
        this.spanMiliseconds.innerHTML = this.formatZeros(String(miliseconds),3);
        this.timeText.innerHTML = this.formatTime(this.formatZeros(String(days),2),this.spanHours.innerHTML,this.spanMinutes.innerHTML,this.spanSeconds.innerHTML,this.spanMiliseconds.innerHTML);
    }

    formatZeros(text: string, lenght: number): string {
        let result = text;
        while(result.length < lenght) {
            result = "0" + result;
        }
        return result
    }

    formatTime(days, hours, minutes, seconds, miliseconds) {
        return days + ":" + hours + ":" + minutes + ":" + seconds + "." + miliseconds;
    }
}

let timeCalculator = new TimeCalculator();