# Test the prediction API for all three models with a sample text
$sample = "Breaking: sample news text to classify which is long enough to pass validation and test all models."
$models = @("LOGISTIC","DECISION_TREE","RANDOM_FOREST")

foreach ($m in $models) {
  Write-Host "\n=== Model: $m ===" -ForegroundColor Cyan
  $body = @{ text = $sample; model = $m } | ConvertTo-Json
  try {
    $res = Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/predict -Body $body -ContentType 'application/json'
    $res | ConvertTo-Json -Depth 5
  } catch {
    Write-Host "Error calling API for model $m:`n$($_.Exception.Message)" -ForegroundColor Red
  }
}
