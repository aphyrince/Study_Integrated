class AlarmModule:Module(){
    override fun definition() = ModuleDefinition{
        Name("AlarmModule")

        Events("onAlarmTriggered")


        
        sendEvent("onAlarmTriggered"
            ,mapOf(
                "alarmId" to "alarm-1",
                "timestamp" to System.currentTimeMillis()
            ))
    }
}