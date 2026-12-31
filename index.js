var TimeCalculator = /** @class */ (function () {
    function TimeCalculator(targetTime) {
        if (targetTime === void 0) { targetTime = new Date(new Date().getFullYear() + 1, 0, 1, 0, 0, 0, 0); }
        this.progDays = document.getElementById("progDays");
        this.progHours = document.getElementById("progHours");
        this.progMinutes = document.getElementById("progMinutes");
        this.progSeconds = document.getElementById("progSeconds");
        this.progMiliseconds = document.getElementById("progMiliseconds");
        this.progTotalDay = document.getElementById("progTotalDay");
        this.progTotalYear = document.getElementById("progTotalYear");
        this.spanDays = document.getElementById("spanDays");
        this.spanHours = document.getElementById("spanHours");
        this.spanMinutes = document.getElementById("spanMinutes");
        this.spanSeconds = document.getElementById("spanSeconds");
        this.spanMiliseconds = document.getElementById("spanMiliseconds");
        this.timeText = document.getElementById("timeText");
        console.log(targetTime);
        this.changeTargetTime(targetTime);
        setTimeout(this.startTimer.bind(this), 100);
    }
    TimeCalculator.prototype.startTimer = function () {
        setInterval(this.updateTime.bind(this), 1);
    };
    TimeCalculator.prototype.checkLeapYear = function (year) {
        if (year % 100 === 0) {
            return year % 400 === 0;
        }
        else {
            return year % 4 === 0;
        }
    };
    TimeCalculator.prototype.changeTargetTime = function (targetTime) {
        if (targetTime === void 0) { targetTime = new Date(new Date().getFullYear() + 1, 0, 1, 0, 0, 0, 0); }
        this.targetTime = targetTime;
        if (this.checkLeapYear(this.targetTime.getFullYear())) {
            this.progDays.max = 366;
        }
        else {
            this.progDays.max = 365;
        }
        this.progTotalYear.max = (((this.progDays.max * 24 + this.progHours.max) * 60 + this.progMinutes.max) * 60 + this.progSeconds.max) * 1000 + this.progMiliseconds.max;
        this.targetTime = targetTime;
    };
    TimeCalculator.prototype.updateTime = function () {
        console.log("UPDATE");
        var diff = this.targetTime.getTime() - new Date().getTime();
        if (diff < 0) {
            //Reset
            alert("ŠŤASTNÝ NOVÝ ROK!");
            this.changeTargetTime();
        }
        var totalYear = diff;
        var totalDay = diff;
        var days = 0;
        var hours = 0;
        var minutes = 0;
        var seconds = 0;
        var miliseconds = 0;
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
        this.spanDays.innerHTML = this.formatZeros(String(days), 3);
        this.spanHours.innerHTML = this.formatZeros(String(hours), 2);
        this.spanMinutes.innerHTML = this.formatZeros(String(minutes), 2);
        this.spanSeconds.innerHTML = this.formatZeros(String(seconds), 2);
        this.spanMiliseconds.innerHTML = this.formatZeros(String(miliseconds), 3);
        this.timeText.innerHTML = this.formatTime(this.formatZeros(String(days), 2), this.spanHours.innerHTML, this.spanMinutes.innerHTML, this.spanSeconds.innerHTML, this.spanMiliseconds.innerHTML);
    };
    TimeCalculator.prototype.formatZeros = function (text, lenght) {
        var result = text;
        while (result.length < lenght) {
            result = "0" + result;
        }
        return result;
    };
    TimeCalculator.prototype.formatTime = function (days, hours, minutes, seconds, miliseconds) {
        return days + ":" + hours + ":" + minutes + ":" + seconds + "." + miliseconds;
    };
    return TimeCalculator;
}());
var timeCalculator = new TimeCalculator();
