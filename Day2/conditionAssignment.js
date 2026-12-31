function launchBrowser(browserName){
var browserName;
    if(browserName==='chrome')
{console.log(browserName)}
else
    console.log(browserName);
}launchBrowser('chrome')

function runTests(testType){
    var testType
switch(testType){
case 'smoke':
    console.log('smoke test')
    break;
    case 'sanity':
            console.log('sanity test')
            break
case 'regression':
    console.log('regression test')
    break
default :
    console.log('smoke test')

}
}runTests('sanity')
