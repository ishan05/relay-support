const form = document.querySelector('#request')
const button = form.querySelector('button')
const statusText = form.querySelector('output')
button.disabled = false
form.addEventListener('submit', async event => {
  event.preventDefault()
  if (button.disabled) return
  const email = document.querySelector('#email').value.trim()
  const message = document.querySelector('#message').value.trim()
  if (!message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    statusText.textContent = 'Enter a valid email address and a message.'
    return
  }
  button.disabled = true
  statusText.textContent = 'Sending…'
  try {
    const result = await fetch('https://relay-tv-privacy-8y3y-default-rtdb.firebaseio.com/requests.json', {
      method: 'POST', referrerPolicy: 'no-referrer', credentials: 'omit',
      body: JSON.stringify({email, message, received: {'.sv': 'timestamp'}})
    })
    if (!result.ok || !(await result.json()).name) throw Error()
    form.reset()
    statusText.textContent = 'Your message was sent privately. Replies will go to your email.'
  } catch {
    statusText.textContent = 'Delivery could not be confirmed. Check your connection and try again.'
  } finally {
    button.disabled = false
  }
})
