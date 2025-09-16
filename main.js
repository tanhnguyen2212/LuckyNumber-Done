 let number, attempts, startTime, timer, playerName;

        function start() {
            playerName = document.getElementById("name").value.trim();
            if (!playerName) {
                alert("Vui lòng nhập tên của bạn!");
            }
            document.getElementById("nameForm").style.display = 'none';
            document.getElementById("game").style.display = 'block';
            document.getElementById("playerName").textContent = playerName;
            startGame();
        }

        function startGame() {
            number = Math.floor(Math.random() * 100) + 1;
            attempts = 0;
            startTime = Date.now();
            
            document.getElementById("count").textContent = '0';
            document.getElementById("time").textContent = '0';
            document.getElementById("result").innerHTML = '';
            document.getElementById("result").className = '';
            document.getElementById("guess").value = '';
            
            timer = setInterval(() => {
                document.getElementById("time").textContent = Math.floor((Date.now() - startTime) / 1000);
            }, 1000);
        }

        function check() {
            let guess = parseInt(document.getElementById("guess").value);
            let result = document.getElementById("result");
            
            if (!guess || guess < 1 || guess > 100) {
                result.innerHTML = "⚠️ Vui lòng nhập số từ 1 đến 100";
                result.className = 'error';
                return;
            }
            
            attempts++;
            document.getElementById("count").textContent = attempts;
            
            if (guess === number) {
                clearInterval(timer);
                let time = Math.floor((Date.now() - startTime) / 1000);
                result.innerHTML = `🎉 Chúc mừng! Số ${number} chính là đáp án!<br>Bạn đã hoàn thành trong ${time} giây!`;
                result.className = 'success bounce';
                save(playerName, attempts, time);
            } else if (guess < number) {
                result.innerHTML = `📈 Số cần tìm lớn hơn ${guess}. Thử lại!`;
                result.className = 'hint';
            } else {
                result.innerHTML = `📉 Số cần tìm nhỏ hơn ${guess}. Thử lại!`;
                result.className = 'hint';
            }
            
            document.getElementById("guess").value = '';
            document.getElementById("guess").focus();
        }

        function save(name, attempts, time) {
            let data = JSON.parse(localStorage.getItem('luckyNumberScores') || '[]');
            data.push({ name, attempts, time, date: new Date().toLocaleString('vi-VN') });
            data.sort((a, b) => a.attempts - b.attempts || a.time - b.time);
            localStorage.setItem('luckyNumberScores', JSON.stringify(data));
            updateRank();
        }

        function updateRank() {
            let data = JSON.parse(localStorage.getItem('luckyNumberScores') || '[]');
            let rankBody = document.getElementById("rank");
            let emptyState = document.getElementById("emptyState");
            
            if (data.length === 0) {
                rankBody.innerHTML = '';
                emptyState.style.display = 'block';
                return;
            }
            
            emptyState.style.display = 'none';
            let html = '';
            
            data.forEach((score, index) => {
                let rankClass = '';
                let medal = '';
                
                if (index === 0) {
                    rankClass = 'rank-1';
                    medal = '🥇';
                } else if (index === 1) {
                    rankClass = 'rank-2';
                    medal = '🥈';
                } else if (index === 2) {
                    rankClass = 'rank-3';
                    medal = '🥉';
                }
                
                html += `
                    <tr class="${rankClass}">
                        <td><span class="medal">${medal}</span>${index + 1}</td>
                        <td>${score.name}</td>
                        <td>${score.attempts} lần</td>
                        <td>${score.time}s</td>
                    </tr>
                `;
            });
            
            rankBody.innerHTML = html;
        }

        function reset() {
            clearInterval(timer);
            startGame();
        }

        function clearLeaderboard() {
            if (confirm('Bạn có chắc chắn muốn xóa toàn bộ bảng xếp hạng?')) {
                localStorage.removeItem('luckyNumberScores');
                updateRank();
            }
        }

        // Event listeners
        document.addEventListener("keypress", function(e) {
            if (e.key === "Enter") {
                if (document.getElementById("nameForm").style.display !== 'none') {
                    start();
                } else {
                    check();
                }
            }
        });

        // Initialize
        updateRank();