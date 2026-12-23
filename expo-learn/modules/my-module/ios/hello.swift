public class MyModule : Module(){
    public func definition() -> ModuleDefinition{
        Name("MyModule")

        AsyncFunction("hello") {
            (name:String) in 
            return "Hello \(name)!"
        }
    }
}