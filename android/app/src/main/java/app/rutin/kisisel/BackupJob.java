package app.rutin.kisisel;
import android.app.job.*;
public final class BackupJob extends JobService {
    @Override public boolean onStartJob(JobParameters args){
        new Thread(()->{
            try(LocalStore store=new LocalStore(this)){store.flush();Agenda.renew(this,store);}
            finally{jobFinished(args,false);}
        },"rutin-backup").start();
        return true;
    }
    @Override public boolean onStopJob(JobParameters args){return true;}
}
