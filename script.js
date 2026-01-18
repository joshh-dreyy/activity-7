// W3.5 Activity 7: Data Visualization with Chart.js
// Learning Objectives: Transform API data into visual charts

class DataVisualizationManager {
    constructor() {
        this.charts = {};
        this.apiData = {};
        this.initializeEventListeners();
        this.initializeCharts();
    }

    initializeEventListeners() {
        document.getElementById('loadWeatherData').addEventListener('click', () => this.loadWeatherData());
        document.getElementById('loadStockData').addEventListener('click', () => this.loadStockData());
        document.getElementById('loadUserData').addEventListener('click', () => this.loadUserData());
        document.getElementById('clearCharts').addEventListener('click', () => this.clearAllCharts());
    }

    initializeCharts() {
        // Initialize empty charts with default configurations
        this.initializeWeatherChart();
        this.initializeStockChart();
        this.initializeUserChart();
        this.initializePerformanceChart();
    }

    updateStatus(message, type = 'info') {
        const statusElement = document.getElementById('status');
        const indicator = statusElement.querySelector('.status-indicator');

        indicator.textContent = message;
        indicator.className = `status-indicator ${type}`;

        // Auto-clear status after 3 seconds
        setTimeout(() => {
            indicator.textContent = 'Ready';
            indicator.className = 'status-indicator';
        }, 3000);
    }

    async loadWeatherData() {
        this.updateStatus('Loading weather data...', 'loading');

        try {
            // Simulate API call with mock weather data
            const weatherData = await this.simulateWeatherAPI();
            this.apiData.weather = weatherData;

            this.updateWeatherChart(weatherData);
            this.updateDataPreview('Weather', weatherData);
            this.updateStatus('Weather data loaded successfully!', 'success');

        } catch (error) {
            console.error('Weather data loading failed:', error);
            this.updateStatus('Failed to load weather data', 'error');
        }
    }

    async loadStockData() {
        this.updateStatus('Loading stock data...', 'loading');

        try {
            // Simulate API call with mock stock data
            const stockData = await this.simulateStockAPI();
            this.apiData.stocks = stockData;

            this.updateStockChart(stockData);
            this.updateDataPreview('Stocks', stockData);
            this.updateStatus('Stock data loaded successfully!', 'success');

        } catch (error) {
            console.error('Stock data loading failed:', error);
            this.updateStatus('Failed to load stock data', 'error');
        }
    }

    async loadUserData() {
        // TODO 4: Real-Time Chart Updates with Multiple Charts (Hard)
        // OBJECTIVE: Load data from API and update multiple charts simultaneously
        //
        // WHAT YOU NEED TO DO:
        // 1. Show loading status while fetching data
        // 2. Call simulateUserAPI() to get mock user analytics data
        // 3. Store the data in this.apiData.users
        // 4. Update TWO charts with the data:
        //    - User demographics chart (updateUserChart)
        //    - Performance radar chart (updatePerformanceChart)
        // 5. Update the data preview pane
        // 6. Show success status when complete
        // 7. Handle errors gracefully with try-catch
        //
        // SUCCESS CRITERIA:
        // ✅ Click "Load User Data" and see loading indicator
        // ✅ Doughnut chart updates with Desktop/Mobile/Tablet percentages
        // ✅ Radar chart updates with 5 performance metrics
        // ✅ Data preview shows raw JSON data
        // ✅ Status indicator shows "User data loaded successfully!"
        // ✅ If error occurs, shows friendly error message
        //
        // HINTS:
        // - Use updateStatus() to show loading/success/error states
        // - API returns nested data: { demographics: {...}, performance: {...} }
        // - Update demographic chart with userData (full object)
        // - Update performance chart with userData.performance (nested object)
        // - Always wrap API calls in try-catch for error handling
        //
        // REAL-WORLD APPLICATION:
        // - Admin dashboards loading multiple metrics at once
        // - Analytics platforms showing real-time user behavior
        // - Business intelligence tools displaying KPIs
        //
        // DEBUGGING TIPS:
        // - console.log(userData) to see the data structure
        // - Check browser Network tab to see simulated API timing
        // - Verify both charts update by watching their animations
        //
        // RESOURCES:
        // - MDN Async/Await: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function

        this.updateStatus('Loading user analytics...', 'loading');

        try {
            // Simulate API call with mock user data
            const userData = await this.simulateUserAPI();
            this.apiData.users = userData;

            this.updateUserChart(userData);
            this.updatePerformanceChart(userData.performance);
            this.updateDataPreview('Users', userData);
            this.updateStatus('User data loaded successfully!', 'success');

        } catch (error) {
            console.error('User data loading failed:', error);
            this.updateStatus('Failed to load user data', 'error');
        }
    }

    // Mock API Simulators
    async simulateWeatherAPI() {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const temperatures = [];
        const humidity = [];

        for (let i = 0; i < 7; i++) {
            temperatures.push(Math.floor(Math.random() * 20) + 15); // 15-35°C
            humidity.push(Math.floor(Math.random() * 40) + 30); // 30-70%
        }

        return {
            labels: days,
            temperature: temperatures,
            humidity: humidity,
            location: 'Sample City',
            timestamp: new Date().toISOString()
        };
    }

    async simulateStockAPI() {
        await new Promise(resolve => setTimeout(resolve, 800));

        const companies = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA'];
        const prices = companies.map(() => Math.floor(Math.random() * 200) + 100);
        const changes = companies.map(() => (Math.random() - 0.5) * 10);

        return {
            labels: companies,
            prices: prices,
            changes: changes,
            timestamp: new Date().toISOString()
        };
    }

    async simulateUserAPI() {
        await new Promise(resolve => setTimeout(resolve, 1200));

        return {
            demographics: {
                labels: ['Desktop', 'Mobile', 'Tablet'],
                data: [45, 40, 15]
            },
            activity: {
                labels: ['Active', 'Inactive', 'New'],
                data: [60, 25, 15]
            },
            performance: {
                labels: ['Speed', 'Reliability', 'Usability', 'Security', 'Scalability'],
                data: [85, 92, 78, 88, 75]
            },
            timestamp: new Date().toISOString()
        };
    }

    // Chart Initialization Methods
    initializeWeatherChart() {
        // TODO 1: Create a Line Chart for Weather Data (Easy)
        // OBJECTIVE: Initialize a Chart.js line chart to display temperature and humidity trends
        //
        // WHAT YOU NEED TO DO:
        // 1. Get the 2D context from the canvas element with id 'weatherChart'
        // 2. Create a new Chart instance with type 'line'
        // 3. Configure two datasets:
        //    - Dataset 1: Temperature (green color #4CAF50)
        //    - Dataset 2: Humidity (blue color #2196F3)
        // 4. Set up responsive options with title and legend
        //
        // SUCCESS CRITERIA:
        // ✅ Empty line chart appears in the "Weather Trends" section
        // ✅ Chart has proper title "Weather Trends"
        // ✅ Two dataset labels show in legend: "Temperature (°C)" and "Humidity (%)"
        // ✅ Chart is responsive (resizes with window)
        //
        // HINTS:
        // - Use document.getElementById('weatherChart').getContext('2d')
        // - Chart.js syntax: new Chart(ctx, { type: 'line', data: {...}, options: {...} })
        // - Start with empty arrays for labels and data: []
        // - Set tension: 0.4 for smooth curves
        //
        // RESOURCES:
        // - Chart.js Line Charts: https://www.chartjs.org/docs/latest/charts/line.html
        // - Chart.js Getting Started: https://www.chartjs.org/docs/latest/getting-started/

        const ctx = document.getElementById('weatherChart').getContext('2d');
        this.charts.weather = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Temperature (°C)',
                    data: [],
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Humidity (%)',
                    data: [],
                    borderColor: '#2196F3',
                    backgroundColor: 'rgba(33, 150, 243, 0.1)',
                    tension: 0.4,
                    fill: false
                }]
            },
            options: {
                // BEST PRACTICE: Responsive Design for Data
                // How should charts behave on mobile devices?
                // Consider: Touch interactions, screen real estate
                // Research: Mobile-first data visualization principles
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Weather Trends'
                    },
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    initializeStockChart() {
        // TODO 3: Implement Multiple Chart Types - Bar Chart (Medium)
        // OBJECTIVE: Create a bar chart to compare stock prices across different companies
        //
        // WHAT YOU NEED TO DO:
        // 1. Get the 2D context from canvas element with id 'stockChart'
        // 2. Create a Chart instance with type 'bar'
        // 3. Configure one dataset with colorful bars (5 different colors provided)
        // 4. Set up options: responsive, title "Stock Prices", legend hidden
        // 5. Configure y-axis to begin at zero
        //
        // SUCCESS CRITERIA:
        // ✅ Empty bar chart appears in the "Stock Prices" section
        // ✅ Chart is ready to display 5 different colored bars
        // ✅ Y-axis starts at zero (important for comparing values)
        // ✅ Legend is hidden (not needed for single dataset)
        //
        // HINTS:
        // - Bar charts are perfect for comparing discrete categories (companies)
        // - Use different colors for each bar to make them distinguishable
        // - backgroundColor is an array: ['color1', 'color2', ...]
        // - Set legend.display: false since we only have one dataset
        //
        // KEY LEARNING: When to use Bar vs Line charts?
        // - Bar charts: Comparing categories (companies, products, countries)
        // - Line charts: Showing trends over time (temperature, stock history)
        //
        // RESOURCES:
        // - Chart.js Bar Charts: https://www.chartjs.org/docs/latest/charts/bar.html

        const ctx = document.getElementById('stockChart').getContext('2d');
        this.charts.stock = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Stock Price ($)',
                    data: [],
                    backgroundColor: [
                        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'
                    ],
                    borderColor: [
                        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Stock Prices'
                    },
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    initializeUserChart() {
        // TODO 3 (CONTINUED): Implement Doughnut Chart (Medium)
        // OBJECTIVE: Create a doughnut chart to show proportional data (user demographics)
        //
        // WHAT YOU NEED TO DO:
        // 1. Get the 2D context from canvas element with id 'userChart'
        // 2. Create a Chart instance with type 'doughnut'
        // 3. Configure one dataset with 3 colors (for Desktop, Mobile, Tablet)
        // 4. Set borderColor to white (#fff) for clean separation between segments
        // 5. Position legend at bottom
        //
        // SUCCESS CRITERIA:
        // ✅ Empty doughnut chart appears in the "User Demographics" section
        // ✅ Chart is ready to display 3 segments with different colors
        // ✅ Legend positioned at bottom showing category labels
        // ✅ White borders separate segments clearly
        //
        // HINTS:
        // - Doughnut charts are perfect for showing parts of a whole (percentages)
        // - Similar to pie charts but with a hole in the center (modern look)
        // - backgroundColor array must match number of data points
        // - Legend.position options: 'top', 'bottom', 'left', 'right'
        //
        // KEY LEARNING: When to use Doughnut/Pie charts?
        // - Use for: Showing proportions (market share, demographics, distribution)
        // - Don't use for: More than 5-6 categories (becomes hard to read)
        // - Don't use for: Comparing exact values (use bar chart instead)
        //
        // RESOURCES:
        // - Chart.js Doughnut & Pie Charts: https://www.chartjs.org/docs/latest/charts/doughnut.html

        const ctx = document.getElementById('userChart').getContext('2d');
        this.charts.user = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: [],
                datasets: [{
                    data: [],
                    backgroundColor: [
                        '#FF6384', '#36A2EB', '#FFCE56'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'User Demographics'
                    },
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    initializePerformanceChart() {
        const ctx = document.getElementById('performanceChart').getContext('2d');
        this.charts.performance = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Performance Score',
                    data: [],
                    fill: true,
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderColor: 'rgb(255, 99, 132)',
                    pointBackgroundColor: 'rgb(255, 99, 132)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgb(255, 99, 132)'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'System Performance'
                    }
                },
                scales: {
                    r: {
                        angleLines: {
                            display: false
                        },
                        suggestedMin: 0,
                        suggestedMax: 100
                    }
                }
            }
        });
    }

    // Chart Update Methods
    updateWeatherChart(data) {
        // TODO 2: Transform and Update Chart Data (Medium)
        // OBJECTIVE: Learn how to transform raw API data into chart-compatible format
        //
        // WHAT YOU NEED TO DO:
        // 1. Update the chart's labels array with data.labels (day names)
        // 2. Update dataset[0].data with temperature values
        // 3. Update dataset[1].data with humidity values
        // 4. Call chart.update() to re-render the chart
        //
        // SUCCESS CRITERIA:
        // ✅ Click "Load Weather Data" button and see populated line chart
        // ✅ Chart displays 7 days of data (Mon-Sun)
        // ✅ Green line shows temperature values (15-35°C range)
        // ✅ Blue line shows humidity values (30-70% range)
        // ✅ Chart animates smoothly when data loads
        //
        // HINTS:
        // - Access chart instance via: this.charts.weather
        // - Data structure: { labels: [...], temperature: [...], humidity: [...] }
        // - Update syntax: chart.data.labels = newLabels
        // - Always call chart.update() after modifying data
        //
        // DEBUGGING TIP:
        // - Use console.log(data) to see the structure of incoming API data
        // - Check that array lengths match: labels.length === temperature.length === humidity.length
        //
        // RESOURCES:
        // - Chart.js Updating Charts: https://www.chartjs.org/docs/latest/developers/updates.html

        this.charts.weather.data.labels = data.labels;
        this.charts.weather.data.datasets[0].data = data.temperature;
        this.charts.weather.data.datasets[1].data = data.humidity;
        this.charts.weather.update();
    }

    updateStockChart(data) {
        this.charts.stock.data.labels = data.labels;
        this.charts.stock.data.datasets[0].data = data.prices;
        this.charts.stock.update();
    }

    updateUserChart(data) {
        this.charts.user.data.labels = data.demographics.labels;
        this.charts.user.data.datasets[0].data = data.demographics.data;
        this.charts.user.update();
    }

    updatePerformanceChart(data) {
        this.charts.performance.data.labels = data.labels;
        this.charts.performance.data.datasets[0].data = data.data;
        this.charts.performance.update();
    }

    updateDataPreview(type, data) {
        const preview = document.getElementById('dataPreview');
        preview.textContent = `${type} Data:\n\n${JSON.stringify(data, null, 2)}`;
    }

    clearAllCharts() {
        Object.values(this.charts).forEach(chart => {
            chart.data.labels = [];
            chart.data.datasets.forEach(dataset => {
                dataset.data = [];
            });
            chart.update();
        });

        document.getElementById('dataPreview').textContent = 'All charts cleared. Click a button above to load data...';
        this.updateStatus('All charts cleared', 'info');
    }

    // TODO 5: Interactive Chart Features (Hard)
    // OBJECTIVE: Add advanced interactivity like tooltips, animations, and hover effects
    //
    // WHAT YOU COULD ADD:
    // 1. Custom Tooltips:
    //    - Show additional context when hovering over data points
    //    - Format numbers with currency symbols, percentages, units
    //    - Add custom HTML content to tooltips
    //
    // 2. Click Handlers:
    //    - Add onClick events to chart segments/bars/points
    //    - Show detailed data modal when clicking a point
    //    - Filter or drill down into specific data categories
    //
    // 3. Animation Customization:
    //    - Change animation duration (default: 1000ms)
    //    - Add animation easing (linear, easeInOut, etc.)
    //    - Stagger animations for multiple datasets
    //
    // 4. Hover Effects:
    //    - Change colors on hover
    //    - Increase size of hovered elements
    //    - Show/hide additional information
    //
    // 5. Export Features:
    //    - Add "Download Chart as PNG" button
    //    - Export data to CSV
    //    - Print-friendly chart layouts
    //
    // SUCCESS CRITERIA:
    // ✅ Choose ONE feature to implement from the list above
    // ✅ Feature works smoothly without errors
    // ✅ Enhances user experience in a meaningful way
    // ✅ Code is well-documented with comments
    //
    // EXAMPLE: Custom Tooltip Implementation
    // Add to chart options:
    // ```javascript
    // plugins: {
    //     tooltip: {
    //         callbacks: {
    //             label: function(context) {
    //                 let label = context.dataset.label || '';
    //                 if (label) {
    //                     label += ': ';
    //                 }
    //                 label += '$' + context.parsed.y.toFixed(2);
    //                 return label;
    //             }
    //         }
    //     }
    // }
    // ```
    //
    // EXAMPLE: Click Handler Implementation
    // Add to chart options:
    // ```javascript
    // onClick: (event, elements) => {
    //     if (elements.length > 0) {
    //         const element = elements[0];
    //         const datasetIndex = element.datasetIndex;
    //         const index = element.index;
    //         const value = chart.data.datasets[datasetIndex].data[index];
    //         alert(`You clicked on: ${value}`);
    //     }
    // }
    // ```
    //
    // EXAMPLE: Download Chart as Image
    // ```javascript
    // downloadChart() {
    //     const canvas = document.getElementById('weatherChart');
    //     const url = canvas.toDataURL('image/png');
    //     const link = document.createElement('a');
    //     link.download = 'weather-chart.png';
    //     link.href = url;
    //     link.click();
    // }
    // ```
    //
    // HINTS:
    // - Start with tooltips (easiest) before moving to complex features
    // - Test interactivity on all chart types (line, bar, doughnut, radar)
    // - Consider mobile users - touch events vs mouse events
    // - Read Chart.js docs for complete plugin API
    //
    // REAL-WORLD APPLICATIONS:
    // - Financial dashboards with drill-down capabilities
    // - Analytics platforms with exportable reports
    // - Interactive data stories and presentations
    // - Business intelligence tools with custom tooltips
    //
    // RESOURCES:
    // - Chart.js Tooltip Configuration: https://www.chartjs.org/docs/latest/configuration/tooltip.html
    // - Chart.js Interactions: https://www.chartjs.org/docs/latest/configuration/interactions.html
    // - Chart.js Events: https://www.chartjs.org/docs/latest/general/interactions/events.html
    // - Chart.js Animations: https://www.chartjs.org/docs/latest/configuration/animations.html
    //
    // CHALLENGE: Can you add ALL 5 features? Create buttons in the UI to trigger them!
}

// Step 2 Examples: Real API Data Charts

async function fetchPokemonStats(pokemonName) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`);
        if (!response.ok) {
            throw new Error(`Pokemon ${pokemonName} not found`);
        }

        const pokemon = await response.json();

        const stats = pokemon.stats.map(stat => stat.base_stat);
        const statNames = pokemon.stats.map(stat => stat.stat.name);

        return {
            name: pokemon.name,
            stats: stats,
            statNames: statNames,
            types: pokemon.types.map(t => t.type.name),
            sprite: pokemon.sprites.front_default
        };
    } catch (error) {
        console.error('Error fetching Pokemon data:', error);
        throw error;
    }
}

async function createPokemonRadarChart() {
    try {
        const pokemonData = await fetchPokemonStats('pikachu');

        const chartData = {
            labels: pokemonData.statNames.map(name => name.charAt(0).toUpperCase() + name.slice(1)),
            datasets: [{
                label: pokemonData.name.charAt(0).toUpperCase() + pokemonData.name.slice(1),
                data: pokemonData.stats,
                backgroundColor: 'rgba(255, 206, 84, 0.2)',
                borderColor: 'rgba(255, 206, 84, 1)',
                borderWidth: 2
            }]
        };

        const ctx = document.getElementById('pokemonChart');
        if (!ctx) return;

        const chartCtx = ctx.getContext('2d');
        new Chart(chartCtx, {
            type: 'radar',
            data: chartData,
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: `${pokemonData.name} Battle Stats`
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 150
                    }
                }
            }
        });
    } catch (error) {
        console.error('Failed to create Pokemon chart:', error);
    }
}

async function fetchCharacterData() {
    try {
        const characterIds = [1, 2, 3, 4, 13];

        const characterPromises = characterIds.map(id =>
            fetch(`https://swapi.dev/api/people/${id}/`).then(response => response.json())
        );

        const characters = await Promise.all(characterPromises);

        return characters.map(char => ({
            name: char.name,
            height: parseInt(char.height) || 0,
            mass: parseInt(char.mass) || 0,
            films: char.films.length
        }));
    } catch (error) {
        console.error('Error fetching character data:', error);
        return [];
    }
}

async function createCharacterChart() {
    const characters = await fetchCharacterData();
    if (!characters.length) return;

    const chartData = {
        labels: characters.map(c => c.name),
        datasets: [{
            label: 'Height (cm)',
            data: characters.map(c => c.height),
            backgroundColor: 'rgba(54, 162, 235, 0.5)',
            borderColor: 'rgb(54, 162, 235)',
            borderWidth: 1
        }]
    };

    const ctx = document.getElementById('characterChart');
    if (!ctx) return;

    const chartCtx = ctx.getContext('2d');
    new Chart(chartCtx, {
        type: 'bar',
        data: chartData,
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Star Wars Character Heights'
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Step 4: Interactive Features

function showLoading(chartId) {
    const canvas = document.getElementById(chartId);
    if (!canvas) return;

    const container = canvas.parentElement;
    if (!container) return;

    let loading = container.querySelector('.loading-indicator');
    if (!loading) {
        loading = document.createElement('div');
        loading.className = 'loading-indicator';
        loading.style.fontSize = '0.85rem';
        loading.style.marginTop = '4px';
        container.appendChild(loading);
    }
    loading.textContent = 'Loading chart data...';
}

function hideLoading(chartId) {
    const canvas = document.getElementById(chartId);
    if (!canvas) return;

    const container = canvas.parentElement;
    if (!container) return;

    const loading = container.querySelector('.loading-indicator');
    if (loading) {
        loading.remove();
    }
}

async function comparePokemon() {
    const input1 = document.getElementById('pokemon1Input');
    const input2 = document.getElementById('pokemon2Input');
    if (!input1 || !input2) return;

    const name1 = (input1.value || 'pikachu').trim();
    const name2 = (input2.value || 'charmander').trim();

    if (!name1 || !name2) return;

    try {
        showLoading('pokemonChart');

        const [poke1Data, poke2Data] = await Promise.all([
            fetchPokemonStats(name1),
            fetchPokemonStats(name2)
        ]);

        const labels = poke1Data.statNames.map(
            name => name.charAt(0).toUpperCase() + name.slice(1)
        );

        const chartData = {
            labels,
            datasets: [
                {
                    label: poke1Data.name.charAt(0).toUpperCase() + poke1Data.name.slice(1),
                    data: poke1Data.stats,
                    backgroundColor: 'rgba(255, 206, 84, 0.2)',
                    borderColor: 'rgba(255, 206, 84, 1)',
                    borderWidth: 2
                },
                {
                    label: poke2Data.name.charAt(0).toUpperCase() + poke2Data.name.slice(1),
                    data: poke2Data.stats,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2
                }
            ]
        };

        const canvas = document.getElementById('pokemonChart');
        if (!canvas) return;

        const existing = Chart.getChart(canvas);
        if (existing) {
            existing.destroy();
        }

        const ctx = canvas.getContext('2d');
        new Chart(ctx, {
            type: 'radar',
            data: chartData,
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: `${poke1Data.name} vs ${poke2Data.name}`
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 150
                    }
                }
            }
        });
    } catch (error) {
        console.error('Pokemon comparison failed:', error);
        alert('Could not find one or both Pokemon. Try different names!');
    } finally {
        hideLoading('pokemonChart');
    }
}

function downloadWeatherChart() {
    const canvas = document.getElementById('weatherChart');
    if (!canvas) return;

    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'weather-chart.png';
    link.href = url;
    link.click();
}

// Step 3: Additional Chart Types

async function createPokemonTypeChart() {
    try {
        const pokemonNames = ['pikachu', 'charmander', 'bulbasaur', 'squirtle', 'jigglypuff', 'meowth'];

        const pokemonDataList = await Promise.all(
            pokemonNames.map(name => fetchPokemonStats(name))
        );

        const typeCount = {};
        pokemonDataList.forEach(pokemon => {
            pokemon.types.forEach(type => {
                typeCount[type] = (typeCount[type] || 0) + 1;
            });
        });

        const chartData = {
            labels: Object.keys(typeCount),
            datasets: [{
                label: 'Number of Pokemon',
                data: Object.values(typeCount),
                backgroundColor: [
                    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
                    '#9966FF', '#FF9F40', '#8BC34A', '#E91E63'
                ]
            }]
        };

        const canvas = document.getElementById('typeChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        new Chart(ctx, {
            type: 'doughnut',
            data: chartData,
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Pokemon Type Distribution'
                    },
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    } catch (error) {
        console.error('Failed to create type chart:', error);
    }
}

async function createFilmsScatterChart() {
    try {
        const characters = await fetchCharacterData();
        if (!characters.length) return;

        const points = characters
            .filter(c => c.height > 0 && c.mass > 0)
            .map(c => ({ x: c.height, y: c.mass, label: c.name }));

        const chartData = {
            datasets: [{
                label: 'Characters',
                data: points,
                backgroundColor: 'rgba(75, 192, 192, 0.6)',
                borderColor: 'rgba(75, 192, 192, 1)'
            }]
        };

        const canvas = document.getElementById('scatterChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        new Chart(ctx, {
            type: 'scatter',
            data: chartData,
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Character Height vs Mass'
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                const point = context.raw;
                                return `${point.label}: ${point.x}cm, ${point.y}kg`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Height (cm)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Mass (kg)'
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Failed to create films scatter chart:', error);
    }
}

async function createHumidityChart(city = 'London') {
    const forecastData = await fetchWeatherForecast(city);
    if (!forecastData.length) return;

    const chartData = {
        labels: forecastData.map(item => item.time),
        datasets: [{
            label: 'Humidity (%)',
            data: forecastData.map(item => item.humidity),
            backgroundColor: 'rgba(54, 162, 235, 0.5)',
            borderColor: 'rgb(54, 162, 235)',
            borderWidth: 1
        }]
    };

    const canvas = document.getElementById('humidityChart');
    if (!canvas) return;

    const existing = Chart.getChart(canvas);
    if (existing) {
        existing.destroy();
    }

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: `Humidity Levels - ${city}`
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

async function fetchWeatherForecast(city = 'London') {
    try {
        const apiKey = '853efaa8e90717b1c211f4d2fc7a959b';
        const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Weather data not available');
        }

        const data = await response.json();

        const forecastData = data.list.slice(0, 7).map(item => ({
            time: new Date(item.dt * 1000).toLocaleDateString('en-US', {
                weekday: 'short',
                hour: '2-digit'
            }),
            temperature: Math.round(item.main.temp),
            humidity: item.main.humidity,
            description: item.weather[0].description
        }));

        return forecastData;
    } catch (error) {
        // Using mock data fallback when real weather API is unavailable or unauthorized
        console.info(`Using mock weather data for city: ${city}`);
        // City-specific fallback data so charts visibly change even without a real API key
        const lowerCity = city.toLowerCase();

        if (lowerCity === 'london') {
            return [
                { time: 'Mon 12', temperature: 18, humidity: 70 },
                { time: 'Mon 15', temperature: 19, humidity: 68 },
                { time: 'Mon 18', temperature: 17, humidity: 75 },
                { time: 'Tue 00', temperature: 15, humidity: 80 },
                { time: 'Tue 03', temperature: 14, humidity: 82 },
                { time: 'Tue 06', temperature: 15, humidity: 79 },
                { time: 'Tue 09', temperature: 17, humidity: 73 }
            ];
        }

        if (lowerCity === 'new york') {
            return [
                { time: 'Mon 12', temperature: 26, humidity: 60 },
                { time: 'Mon 15', temperature: 28, humidity: 55 },
                { time: 'Mon 18', temperature: 25, humidity: 58 },
                { time: 'Tue 00', temperature: 22, humidity: 65 },
                { time: 'Tue 03', temperature: 21, humidity: 67 },
                { time: 'Tue 06', temperature: 23, humidity: 63 },
                { time: 'Tue 09', temperature: 25, humidity: 60 }
            ];
        }

        if (lowerCity === 'tokyo') {
            return [
                { time: 'Mon 12', temperature: 30, humidity: 55 },
                { time: 'Mon 15', temperature: 31, humidity: 52 },
                { time: 'Mon 18', temperature: 29, humidity: 58 },
                { time: 'Tue 00', temperature: 27, humidity: 62 },
                { time: 'Tue 03', temperature: 26, humidity: 65 },
                { time: 'Tue 06', temperature: 28, humidity: 60 },
                { time: 'Tue 09', temperature: 29, humidity: 57 }
            ];
        }

        if (lowerCity === 'sydney') {
            return [
                { time: 'Mon 12', temperature: 24, humidity: 50 },
                { time: 'Mon 15', temperature: 26, humidity: 48 },
                { time: 'Mon 18', temperature: 23, humidity: 52 },
                { time: 'Tue 00', temperature: 21, humidity: 55 },
                { time: 'Tue 03', temperature: 20, humidity: 58 },
                { time: 'Tue 06', temperature: 22, humidity: 54 },
                { time: 'Tue 09', temperature: 23, humidity: 51 }
            ];
        }

        // Default fallback if some other city is used
        return [
            { time: 'Mon 12', temperature: 22, humidity: 65 },
            { time: 'Mon 15', temperature: 25, humidity: 60 },
            { time: 'Mon 18', temperature: 23, humidity: 70 },
            { time: 'Tue 00', temperature: 20, humidity: 75 },
            { time: 'Tue 03', temperature: 18, humidity: 80 },
            { time: 'Tue 06', temperature: 19, humidity: 78 },
            { time: 'Tue 09', temperature: 24, humidity: 65 }
        ];
    }
}

async function createWeatherChart(city = 'London') {
    const forecastData = await fetchWeatherForecast(city);
    if (!forecastData.length) return;

    const chartData = {
        labels: forecastData.map(item => item.time),
        datasets: [{
            label: 'Temperature (°C)',
            data: forecastData.map(item => item.temperature),
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            tension: 0.1
        }]
    };

    const canvas = document.getElementById('temperatureChart');
    if (!canvas) return;

    const existing = Chart.getChart(canvas);
    if (existing) {
        existing.destroy();
    }

    const chartCtx = canvas.getContext('2d');
    new Chart(chartCtx, {
        type: 'line',
        data: chartData,
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: `Weather Forecast - ${city}`
                }
            }
        }
    });
}

// STUDENT SUMMARY AND NEXT STEPS
/*
=======================================================
🎯 CONGRATULATIONS ON COMPLETING ACTIVITY 7!
=======================================================

WHAT YOU'VE LEARNED:
✅ TODO 1: Created a line chart for time-series data (weather trends)
✅ TODO 2: Transformed API data into chart-compatible format
✅ TODO 3: Implemented multiple chart types (bar, doughnut, radar)
✅ TODO 4: Updated multiple charts simultaneously from one API call
✅ TODO 5: Added interactive features for better user experience

KEY CONCEPTS MASTERED:
📊 Chart.js Initialization - Setting up different chart types
📈 Data Transformation - Converting raw API data for visualization
🎨 Chart Configuration - Customizing colors, labels, legends
🔄 Real-Time Updates - Dynamically updating charts with new data
🖱️ User Interaction - Adding tooltips, clicks, and hover effects

CHART TYPE DECISION GUIDE:
- Line Chart → Trends over time (stock prices, temperature)
- Bar Chart → Comparing categories (sales by product, user counts)
- Doughnut/Pie → Proportions/percentages (market share, demographics)
- Radar Chart → Multi-dimensional comparisons (performance metrics)

NEXT STEPS FOR PRACTICE:
1. Connect to REAL APIs instead of mock data:
   - OpenWeatherMap API for actual weather data
   - Alpha Vantage API for real stock prices
   - Google Analytics API for website metrics

2. Add more interactivity:
   - Date range pickers to filter data
   - Chart type switcher (toggle between line/bar)
   - Data export to CSV/Excel
   - Print-friendly chart layouts

3. Optimize performance:
   - Lazy load charts (only render when visible)
   - Debounce updates for frequently changing data
   - Use Chart.js decimation plugin for large datasets
   - Implement progressive loading for big data

4. Explore advanced Chart.js features:
   - Mixed chart types (line + bar on same chart)
   - Dual y-axes for comparing different scales
   - Time series with zoom/pan capabilities
   - Annotations for highlighting important data points

5. Build a complete dashboard:
   - Combine multiple charts into a cohesive interface
   - Add filters and controls for data exploration
   - Implement responsive design for mobile devices
   - Create shareable dashboard links

DEBUGGING CHECKLIST:
□ Open browser DevTools (F12) and check Console for errors
□ Verify data structure matches what chart expects
□ Check that canvas elements exist in HTML
□ Ensure Chart.js library is loaded before your script
□ Validate data arrays have matching lengths
□ Test with mock data first before connecting real APIs

PORTFOLIO IDEAS:
🎨 Personal Finance Dashboard - Track spending with pie/bar charts
📊 COVID-19 Tracker - Show cases/deaths trends by country
🏃 Fitness Tracker - Visualize workout stats and progress
📚 Book Reading Tracker - Chart books read over time
🌤️ Weather Dashboard - Display forecast with line charts

RESOURCES FOR CONTINUED LEARNING:
- Chart.js Official Docs: https://www.chartjs.org/docs/latest/
- Chart.js Samples: https://www.chartjs.org/docs/latest/samples/
- D3.js (Advanced): https://d3js.org/
- Recharts (React): https://recharts.org/

Remember: Great data visualization makes complex data accessible!
The best charts tell a story and help users make informed decisions.

Happy Charting! 📊✨
*/

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DataVisualizationManager();
    createPokemonRadarChart();
    createCharacterChart();
    createWeatherChart();
    createPokemonTypeChart();
    createFilmsScatterChart();
    createHumidityChart();

    const compareBtn = document.getElementById('compareBtn');
    if (compareBtn) {
        compareBtn.addEventListener('click', comparePokemon);
    }

    const citySelect = document.getElementById('citySelect');
    if (citySelect) {
        citySelect.addEventListener('change', (event) => {
            const city = event.target.value;
            createWeatherChart(city);
            createHumidityChart(city);
        });
    }

    const downloadWeatherBtn = document.getElementById('downloadWeatherBtn');
    if (downloadWeatherBtn) {
        downloadWeatherBtn.addEventListener('click', downloadWeatherChart);
    }
});

// Chart.js global configuration
Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = '#333';