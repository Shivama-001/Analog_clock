

        let hr = document.getElementById("hour");
        let min = document.getElementById("min");
        let sec = document.getElementById("sec");
        //let date = new Date();

        function displayTime(){
            let data = new Date();

            //getting Hour ,min from data
            let hh = data.getHours();
            let mm = data.getMinutes();
            let ss = data.getSeconds();


            let hRotation = 30 * hh + mm / 2;
            let mRotation = 6 * mm + ss / 10;
            let sRotation = 6 * ss;

            hr.style.transform = `rotate(${hRotation}deg)`;
            min.style.transform = `rotate(${mRotation}deg)`;
            sec.style.transform = `rotate(${sRotation}deg)`;

        }
        setInterval(displayTime, 1000)
