enum Environment {
    LOCAL,
    DEVELOPMENT,
    STAGING,
    PRODUCTION
}

function runTests(env: Environment): void {
    console.log("running test is : ", env)
}
runTests(Environment.PRODUCTION)