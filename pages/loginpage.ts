class LoginPage
{
    constructor(page) 
    {
       this.page = page 
       this.username = "#id_username"
       this.password = "#id_password"
       this.loginbutton = ('button[type="submit"]')
    }
    async loginToApp()
    {
        await this.page.fill(this.username,"alchemist7388@gmail.com")
        await this.page.fill(this.password,"Wolfsrain#12")
        await this.page.click(this.loginbutton)
    }
}

module.exports = LoginPage;
