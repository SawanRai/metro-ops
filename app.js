// Dummy data for trains
        const trains = [
            { id: 1, name: "Train 101", route: "Aluva - Pettah", status: "available", mileage: 45000, fitness: 92, occupancy: 78, lastMaintenance: "2023-08-15", branding: "Standard" },
            { id: 2, name: "Train 102", route: "Pettah - Aluva", status: "available", mileage: 42000, fitness: 88, occupancy: 65, lastMaintenance: "2023-08-20", branding: "Standard" },
            { id: 3, name: "Train 103", route: "Aluva - Maharaja's", status: "maintenance", mileage: 51000, fitness: 65, occupancy: 0, lastMaintenance: "2023-07-10", branding: "Ad-Wrap A" },
            { id: 4, name: "Train 104", route: "Maharaja's - Pettah", status: "available", mileage: 38000, fitness: 95, occupancy: 82, lastMaintenance: "2023-09-01", branding: "Ad-Wrap B" },
            { id: 5, name: "Train 105", route: "JLN - Pettah", status: "available", mileage: 47000, fitness: 85, occupancy: 71, lastMaintenance: "2023-08-25", branding: "Standard" }
        ];

        // Dummy data for stations
        const stations = [
            { id: "ALU", name: "Aluva", x: 10, y: 50 },
            { id: "MCS", name: "Maharaja's College", x: 40, y: 30 },
            { id: "JLN", name: "JLN Stadium", x: 70, y: 50 },
            { id: "PET", name: "Pettah", x: 90, y: 30 }
        ];

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            renderTrainList();
            drawMetroMap();
            initFitnessChart();
            setupEventListeners();
        });

        // Render train list
        function renderTrainList() {
            const trainList = document.getElementById('trainList');
            trainList.innerHTML = '';
            
            trains.forEach(train => {
                const trainItem = document.createElement('div');
                trainItem.className = 'train-item';
                trainItem.dataset.id = train.id;
                
                trainItem.innerHTML = `
                    <div class="train-icon">
                        <i class="fas fa-train"></i>
                    </div>
                    <div class="train-info">
                        <div class="train-name">${train.name}</div>
                        <div class="train-details">
                            ${train.route} | Mileage: ${train.mileage} km | Fitness: ${train.fitness}%
                        </div>
                    </div>
                    <div class="train-status status-${train.status}">
                        ${train.status.charAt(0).toUpperCase() + train.status.slice(1)}
                    </div>
                `;
                
                trainList.appendChild(trainItem);
            });
        }

        // Draw metro map
        function drawMetroMap() {
            const metroMap = document.getElementById('metroMap');
            metroMap.innerHTML = '';
            
            // Draw line
            const line = document.createElement('div');
            line.className = 'metro-line';
            line.style.width = '80%';
            line.style.top = '40%';
            line.style.left = '10%';
            metroMap.appendChild(line);
            
            // Draw stations
            stations.forEach(station => {
                const stationEl = document.createElement('div');
                stationEl.className = 'metro-station';
                stationEl.style.left = `${station.x}%`;
                stationEl.style.top = `${station.y}%`;
                stationEl.setAttribute('data-name', station.name);
                metroMap.appendChild(stationEl);
                
                // Station label
                const label = document.createElement('div');
                label.textContent = station.name;
                label.style.position = 'absolute';
                label.style.left = `${station.x}%`;
                label.style.top = `${station.y + 5}%`;
                label.style.transform = 'translateX(-50%)';
                label.style.fontSize = '10px';
                label.style.whiteSpace = 'nowrap';
                label.style.fontWeight = '500';
                metroMap.appendChild(label);
            });
            
            // Draw trains
            const trainPositions = [
                { x: 20, y: 40, name: "Train 101" },
                { x: 50, y: 40, name: "Train 102" },
                { x: 80, y: 40, name: "Train 104" }
            ];
            
            trainPositions.forEach((pos, index) => {
                const train = document.createElement('div');
                train.className = 'metro-train';
                train.style.left = `${pos.x}%`;
                train.style.top = `${pos.y}%`;
                train.setAttribute('data-name', pos.name);
                metroMap.appendChild(train);
            });
        }

        // Initialize fitness chart
        function initFitnessChart() {
            const ctx = document.getElementById('fitnessChart').getContext('2d');
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Train 101', 'Train 102', 'Train 103', 'Train 104', 'Train 105'],
                    datasets: [{
                        label: 'Fitness Score (%)',
                        data: [92, 88, 65, 95, 85],
                        backgroundColor: [
                            'rgba(75, 192, 192, 0.7)',
                            'rgba(75, 192, 192, 0.7)',
                            'rgba(255, 99, 132, 0.7)',
                            'rgba(75, 192, 192, 0.7)',
                            'rgba(75, 192, 192, 0.7)'
                        ],
                        borderColor: [
                            'rgb(75, 192, 192)',
                            'rgb(75, 192, 192)',
                            'rgb(255, 99, 132)',
                            'rgb(75, 192, 192)',
                            'rgb(75, 192, 192)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100
                        }
                    }
                }
            });
        }

        // Setup event listeners
        function setupEventListeners() {
            // Generate ticket
            document.getElementById('generateTicket').addEventListener('click', function() {
                const fromStation = document.getElementById('fromStation').value;
                const toStation = document.getElementById('toStation').value;
                const passengerCount = document.getElementById('passengerCount').value;
                
                const fromName = document.querySelector(`#fromStation option[value="${fromStation}"]`).textContent;
                const toName = document.querySelector(`#toStation option[value="${toStation}"]`).textContent;
                
                const ticketData = `KMRL Ticket: ${fromName} to ${toName} | Passengers: ${passengerCount} | Date: ${new Date().toLocaleDateString()} | Time: ${new Date().toLocaleTimeString()} | Fare: ₹${40 * passengerCount}`;
                
                // Generate QR code
                document.getElementById('qrcode').innerHTML = '';
                QRCode.toCanvas(document.getElementById('qrcode'), ticketData, function(error) {
                    if (error) console.error(error);
                });
                
                // Update ticket info
                document.getElementById('ticketInfo').textContent = `${fromName} → ${toName} | ${passengerCount} passenger(s) | ₹${40 * passengerCount}`;
            });
            
            // Chatbot toggle
            document.getElementById('chatbotToggle').addEventListener('click', function() {
                document.getElementById('chatbot').classList.toggle('open');
            });
            
            document.getElementById('closeChat').addEventListener('click', function() {
                document.getElementById('chatbot').classList.remove('open');
            });
            
            // Send message
            document.getElementById('sendMessage').addEventListener('click', function() {
                const userInput = document.getElementById('userInput');
                const message = userInput.value.trim();
                
                if (message) {
                    addMessage(message, 'user');
                    userInput.value = '';
                    
                    // Simulate bot response
                    setTimeout(() => {
                        let botResponse = "I'm not sure how to help with that. Please contact KMRL support for assistance.";
                        
                        if (message.toLowerCase().includes('ticket')) {
                            botResponse = "You can generate virtual tickets from the 'Generate Virtual Ticket' section on this page. The QR code will be scanned at the station entry.";
                        } else if (message.toLowerCase().includes('delay') || message.toLowerCase().includes('schedule')) {
                            botResponse = "All trains are currently running on schedule. The punctuality rate is 99.5% this month.";
                        } else if (message.toLowerCase().includes('maintenance')) {
                            botResponse = "Currently, 3 trains are under maintenance. They should be back in service within 48 hours.";
                        } else if (message.toLowerCase().includes('route')) {
                            botResponse = "Kochi Metro currently operates from Aluva to Pettah with 24 stations along the route.";
                        } else if (message.toLowerCase().includes('fare') || message.toLowerCase().includes('price')) {
                            botResponse = "The minimum fare is ₹10 and the maximum is ₹60. You can check the exact fare using the fare calculator on our website.";
                        } else if (message.toLowerCase().includes('timing')) {
                            botResponse = "First train starts at 6:00 AM and the last train departs at 10:00 PM from both terminals.";
                        }
                        
                        addMessage(botResponse, 'bot');
                    }, 1000);
                }
            });
            
            // Refresh map
            document.getElementById('refreshMap').addEventListener('click', function() {
                drawMetroMap();
            });
            
            // Train selection
            document.getElementById('trainList').addEventListener('click', function(e) {
                const trainItem = e.target.closest('.train-item');
                if (trainItem) {
                    // Remove previous selection
                    document.querySelectorAll('.train-item').forEach(item => {
                        item.classList.remove('selected');
                    });
                    
                    // Add selection to clicked item
                    trainItem.classList.add('selected');
                    
                    // Show details
                    const trainId = parseInt(trainItem.dataset.id);
                    const train = trains.find(t => t.id === trainId);
                    
                    if (train) {
                        document.getElementById('detail-mileage').textContent = `${train.mileage} km`;
                        document.getElementById('detail-fitness').textContent = `${train.fitness}%`;
                        document.getElementById('detail-maintenance').textContent = train.lastMaintenance;
                        document.getElementById('detail-branding').textContent = train.branding;
                        
                        document.getElementById('trainDetails').classList.add('visible');
                    }
                }
            });
            
            // Allow sending message with Enter key
            document.getElementById('userInput').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    document.getElementById('sendMessage').click();
                }
            });
        }

        // Add message to chat
        function addMessage(text, sender) {
            const chatMessages = document.getElementById('chatMessages');
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${sender}-message`;
            messageDiv.textContent = text;
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }