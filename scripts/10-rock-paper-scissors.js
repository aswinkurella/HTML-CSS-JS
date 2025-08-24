let score = JSON.parse(localStorage.getItem('score')); /*|| {
           wins: 0,
            losses: 0,
            ties:0 
        };*/

        if(score === null){
            score = {
                wins: 0,
                losses: 0,
                ties:0
            };
        }
        updteScoreElement();
        console.log(JSON.parse(localStorage.getItem('score')));
        function playGame(playerMove){
            const c = ComputerMoveclick();
            let result = '';
            if(playerMove === 'scissors'){
                if(c === 'rock'){
                result = 'You Loose..!';
            }else if(c === 'paper'){
                result = 'You win..!'
            }else if (c === 'scissors') {
                result = 'Tiee..!'
            }
            }
            
            else if(playerMove === 'rock'){
                if(c === 'rock'){
                result = 'Tie..!';
            }else if(c === 'paper'){
                result = 'You Loose..!'
            }else if (c === 'scissors') {
                result = 'You Win..!'
            }
            }
            
            else if (playerMove === 'paper'){
                if(c === 'rock'){
                result = 'You Win..!';
            }else if(c === 'paper'){
                result = 'Tie..!'
            }else if (c === 'scissors') {
                result = 'You Loose..!'
            }
            }

            if(result === 'You Win..!') {
                score.wins += 1;
            }else if (result === 'You Loose..!'){
                score.losses += 1;
            }else if(result === 'Tie..!') {
                score.ties += 1;
            }
            localStorage.setItem('score',JSON.stringify(score));
            updteScoreElement();
            document.querySelector('.js-result').innerHTML = result;
            document.querySelector('.js-moves').innerHTML = `You
         <img src="images/${playerMove}-emoji.png" class = "move-icon">
         <img src = "images/${c}-emoji.png" class = "move-icon">
         Computer`;
            //console.log(result);
        }
        function updteScoreElement() {
            document.querySelector('.js-score').innerHTML = `wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`
        }
        function ComputerMoveclick() {
            let c = '';
            const r = Math.random();
            if(r >= 0 && r < 1/3){
                c = 'rock';
            }else if (r >= 1/3 && r < 2/3){
                c = 'paper';
            }else if (r >= 2/3 && r < 1){
                c = 'scissors';
            }
            return c;
        }