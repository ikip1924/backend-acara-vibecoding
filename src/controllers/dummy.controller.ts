
import { Request, Response } from 'express';

export default { getDummyData (req: Request, res: Response) {
  res.status(200).json({ 
		message: 'This is dummy data from the controller!',
		data: "ok"
	});
}
	} 
