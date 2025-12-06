from django.shortcuts import render
from django.utils import timezone
import jdatetime

def home(request):
    now = timezone.now()
    
    # Use simple string formatting instead of complex imports
    current_time = now.strftime('%Y-%m-%d %H:%M:%S')
    
    # Try Persian date, fallback to Gregorian if jdatetime not available
    try:
        jalali = jdatetime.datetime.fromgregorian(datetime=now)
        jalali_time = jalali.strftime('%Y/%m/%d %H:%M:%S')
        jalali_date_fa = jalali.strftime('%A %d %B %Y')
    except:
        # Fallback if jdatetime not installed
        jalali_time = current_time
        jalali_date_fa = now.strftime('%A %d %B %Y')
    
    context = {
        'current_time': current_time,
        'jalali_time': jalali_time,
        'jalali_date_fa': jalali_date_fa,
    }
    return render(request, 'core/home.html', context)
