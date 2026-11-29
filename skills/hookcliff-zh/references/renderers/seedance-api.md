# Seedance through the API

- Account: BytePlus ModelArk (outside mainland China) or Volcengine Ark (mainland). You need an API key; some models need a prepaid pack.
- References: pass each character's reference image as an image reference in every shot that shows them.
- Real-looking faces in reference images can be refused; use the provider's documented portrait options or a stylised look. Never try to get around the filter.
- Clip lengths and prices differ by model and resolution: check the model card before a batch.
- Generation is asynchronous: create a task, poll it, download the video before its link expires.
