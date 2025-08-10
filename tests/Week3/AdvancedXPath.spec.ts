/*
Relative xpath(used real-time)
//(parent relative xpath)/(tagName of child)
//form[@id='login']/p
Example: //div[@id="username_container"]//input


Grand parent ro Grand Child(used real-time)
//(Grand parent relative xpath)/(tagName of grand child)
(//form[@id='login']//label)
Example: //div[@id="usernamegroup"]//input[@id="username"]

Elder sibling to younger sibling: (used real-time)
(Elder sibling relative xpath)/following-sibling::tagName of younger sibling
Example: //label[text()='Usernanme']/following-sibliing::input

Elder cousin to younger cousin: (used real-time)
Elder cousin relative xpath/following::tagName of younger cousin
//input[@id='username']/following::label

Child to Parent ( not used real-time)
// Child relative xpath)/(Parent::Parent tagName)
//input[@id='username']/parent::p

Grand Child to Grand Parent(not used real-time)
//(Grand child relative xpath)/ancestor::tagName of grand parent
Example: //input[@id="password"]/ancestor::form

younger sibling to Elder sibling: (not used real-time)
(Younger sibling relative xpath)/preceding-sibling::tagName of elder sibling
Example: //label[text()='Usernanme']/preceding-sibliing::input


Younger cousin to Elder cousin (not used real-time)
Younger cousin relative xpath/preceding::tagName of Elder cousin
//label[text='password']/preceding::label

*/