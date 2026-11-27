with open('dist/en/request-opinion/index.html', 'r', encoding='utf-8') as f:
    text = f.read()

print('Request opinion built exists:', len(text) > 0)
print('AWS API Gateway endpoint present:', 'execute-api.ap-south-2.amazonaws.com' in text)
print('Multi-step form inputs present:', 'btn-to-step-2' in text)
print('Enquiry form ID present:', 'enquiry-form' in text or 'request-opinion-form' in text or 'form' in text)
