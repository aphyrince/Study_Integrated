class AlarmOptions : Record{
    @Field
    val hour : Int = 7

    @Field
    val minute : Int = 30

    @Field
    val repeatDays: List<Int> = emptylist()

    @Field
    val sound : String = "default"
}