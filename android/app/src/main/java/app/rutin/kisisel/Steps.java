package app.rutin.kisisel;

import android.health.connect.*;
import android.health.connect.datatypes.StepsRecord;
import android.os.OutcomeReceiver;
import java.time.*;

@android.annotation.TargetApi(34)
final class Steps {
    static void read(MainActivity activity,String day,int hour,boolean sleep){
        android.health.connect.datatypes.AggregationType<Long> metric=sleep?android.health.connect.datatypes.SleepSessionRecord.SLEEP_DURATION_TOTAL:StepsRecord.STEPS_COUNT_TOTAL;
        try{
            ZonedDateTime start=LocalDate.parse(day).atTime(hour,0).atZone(ZoneId.systemDefault());
            TimeRangeFilter time=new TimeInstantRangeFilter.Builder().setStartTime(start.toInstant()).setEndTime(start.plusDays(1).toInstant()).build();
            AggregateRecordsRequest<Long> request=new AggregateRecordsRequest.Builder<Long>(time)
                .addAggregationType(metric).build();
            activity.getSystemService(HealthConnectManager.class).aggregate(request,activity.getMainExecutor(),
                new OutcomeReceiver<AggregateRecordsResponse<Long>,HealthConnectException>(){
                    @Override public void onResult(AggregateRecordsResponse<Long> result){
                        activity.stepsResult(day,result.get(metric),sleep);
                    }
                    @Override public void onError(HealthConnectException ignored){activity.stepsResult(day,null,sleep);}
                });
        }catch(Exception e){activity.stepsResult(day,null,sleep);}
    }
}
