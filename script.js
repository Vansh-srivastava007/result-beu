document.addEventListener('DOMContentLoaded', function() {
    const registrationInput = document.getElementById('registration');
    const showResultBtn = document.getElementById('showResult');
    const errorMessage = document.getElementById('errorMessage');

    // Format input as user types (optional - for better UX)
    registrationInput.addEventListener('input', function(e) {
        // Remove any non-digit characters
        e.target.value = e.target.value.replace(/[^\d]/g, '');
        
        // Hide error message when user starts typing
        errorMessage.style.display = 'none';
    });

    // Validate registration number
    function validateRegistrationNumber(regNum) {
        // Check if exactly 11 digits and starts with 2
        const regex = /^2\d{10}$/;
        return regex.test(regNum);
    }

    // Handle show result button click
    showResultBtn.addEventListener('click', function() {
        const registrationNumber = registrationInput.value.trim();
        
        if (!registrationNumber) {
            showError();
            return;
        }

        if (validateRegistrationNumber(registrationNumber)) {
            // Valid registration number - redirect to result page
            openResultPage(registrationNumber);
        } else {
            // Invalid registration number - show error
            showError();
        }
    });

    // Handle Enter key press
    registrationInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            showResultBtn.click();
        }
    });

    function showError() {
        errorMessage.style.display = 'block';
        registrationInput.focus();
        // Add shake animation
        registrationInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            registrationInput.style.animation = '';
        }, 500);
    }

    function openResultPage(regNum) {
        // Create result page content with fetching message and embedded video
        const resultPageHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Result - Registration: ${regNum}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: Arial, sans-serif;
            background-color: #f5f5f5;
            min-height: 100vh;
            line-height: 1.4;
        }
        
        .page-container {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }
        
        .university-header {
            background-color: #f5f5f5;
            color: #333;
            padding: 15px;
            border-bottom: 1px solid #ddd;
        }
        
        .header-content {
            display: flex;
            align-items: center;
            max-width: 1200px;
            margin: 0 auto;
            gap: 15px;
        }
        
        .university-logo {
            width: 60px;
            height: 60px;
            border-radius: 50%;
        }
        
        .university-info h1 {
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 2px;
            color: #1565C0;
        }
        
        .university-info p {
            font-size: 13px;
            color: #666;
            margin: 0;
        }
        
        .main-content {
            flex: 1;
            padding: 20px;
            max-width: 600px;
            margin: 0 auto;
            width: 100%;
        }
        
        .results-card {
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            margin-bottom: 20px;
        }
        
        .card-header {
            background-color: #e8e8e8;
            padding: 15px 20px;
            border-bottom: 1px solid #ddd;
        }
        
        .card-header h2 {
            font-size: 16px;
            font-weight: bold;
            color: #333;
            margin: 0;
        }
        
        .card-body {
            padding: 20px;
        }
        
        .loading-section {
            text-align: center;
            padding: 40px 20px;
        }
        
        .loading-message {
            font-size: 18px;
            color: #1565C0;
            margin-bottom: 20px;
            font-weight: bold;
        }
        
        .loading-spinner {
            display: flex;
            justify-content: center;
            align-items: center;
        }
        
        .spinner {
            width: 40px;
            height: 40px;
            border: 4px solid #f3f3f3;
            border-top: 4px solid #1565C0;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        .result-button-section {
            text-align: center;
            padding: 40px 20px;
        }
        
        .get-result-btn {
            background-color: #1565C0;
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 6px;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            transition: background-color 0.3s;
        }
        
        .get-result-btn:hover {
            background-color: #0D47A1;
        }
        
        .video-container {
            text-align: center;
            padding: 20px 0;
        }
        
        .video-container video {
            width: 100%;
            max-width: 560px;
            height: 315px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            border: none;
        }
        
        .footer {
            background-color: #f0f0f0;
            text-align: center;
            padding: 15px;
            border-top: 1px solid #ddd;
            margin-top: auto;
        }
        
        .footer p {
            font-size: 12px;
            color: #666;
            margin: 0;
        }
        
        @media (max-width: 600px) {
            .loading-message {
                font-size: 16px;
            }
            
            .loading-section, .result-button-section {
                padding: 30px 15px;
            }
            
            .get-result-btn {
                padding: 12px 25px;
                font-size: 15px;
            }
            
            .video-container video {
                height: 250px;
                margin: 0 10px;
            }
        }
    </style>
</head>
<body>
    <div class="page-container">
        <!-- University Header -->
        <div class="university-header">
            <div class="header-content">
                <img src="./attached_assets/image_1754413498226.png" alt="Bihar Engineering University Logo" class="university-logo">
                <div class="university-info">
                    <h1>Bihar Engineering University, Patna</h1>
                    <p>Government of Bihar</p>
                </div>
            </div>
        </div>
        
        <!-- Main Content -->
        <div class="main-content">
            <div class="results-card">
                <div class="card-header">
                    <h2>Results for B.Tech. 1<sup>st</sup> Semester Examination, 2025</h2>
                </div>
                
                <div class="card-body">
                    <!-- Loading Animation -->
                    <div id="loadingSection" class="loading-section">
                        <div class="loading-message">
                            Fetching your result...
                        </div>
                        <div class="loading-spinner">
                            <div class="spinner"></div>
                        </div>
                    </div>
                    
                    <!-- Get Result Button -->
                    <div id="resultButton" class="result-button-section" style="display: none;">
                        <button id="getResultBtn" class="get-result-btn">Get Result</button>
                    </div>
                    
                    <!-- Video Container -->
                    <div id="videoSection" class="video-container" style="display: none;">
                        <video 
                            id="resultVideo"
                            width="100%" 
                            height="315" 
                            controls
                            style="max-width: 560px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);">
                            <source src="./attached_assets/result video.mp4" type="video/mp4">
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Footer -->
        <div class="footer">
            <p>Copyright © 2025 onwards - All rights reserved - Bihar Engineering University, Patna</p>
            <p style="margin-top: 5px; font-style: italic;">Only for fun, do not take it seriously. Made by Vansh & Jalaj</p>
        </div>
    </div>
    
    <script>
        // Show loading for 2 seconds, then show Get Result button
        setTimeout(function() {
            document.getElementById('loadingSection').style.display = 'none';
            document.getElementById('resultButton').style.display = 'block';
        }, 2000);
        
        // Handle Get Result button click
        document.getElementById('getResultBtn').addEventListener('click', function() {
            document.getElementById('resultButton').style.display = 'none';
            document.getElementById('videoSection').style.display = 'block';
            
            const video = document.getElementById('resultVideo');
            video.volume = 1.0; // Max volume
            video.muted = false;
            video.play();
        });
    </script>
</body>
</html>`;

        // Open result in new window/tab
        const resultWindow = window.open('', '_blank');
        resultWindow.document.write(resultPageHTML);
        resultWindow.document.close();
    }
});

// Add CSS animation for shake effect
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);