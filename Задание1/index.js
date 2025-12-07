const existingUserLogin = 'the_best_user'
const existingUserPassword = '12345678'

const userLogin = prompt("Введите логин").trim()
const userPassword = prompt("Введите пароль").trim()

if(existingUserLogin === userLogin.trim() && existingUserPassword === userPassword.trim()) {
    alert(`Добро пожаловать, ${userLogin}`)
} else {
    alert('Логин или Пароль введены неверно!')
}